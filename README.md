# Proyecto 2 — Base de Datos 1
## Ferretería La Confianza — Sistema de Inventario y Ventas

---

## Descripción

Aplicación web full-stack para gestión de inventario y ventas de una ferretería.
Implementa CRUD de productos y clientes, registro transaccional de ventas con descuento automático de stock, y 8 reportes SQL avanzados con exportación a CSV.

---

## Stack utilizado

| Capa       | Tecnología                |
|------------|---------------------------|
| Frontend   | React 18 + Vite + Nginx   |
| Backend    | Node.js 18 + Express 4    |
| Base datos | PostgreSQL 15             |
| Driver SQL | `pg` (sin ORM)            |
| Auth       | JWT + pgcrypto (bcrypt)   |
| Deploy     | Docker Compose            |

---

## Estructura de carpetas

```
proyecto2/
├── docker-compose.yml
├── .env                         ← variables de entorno activas
├── .env.example                 ← plantilla
├── README.md
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│       ├── index.js             ← entry point
│       ├── db/pool.js           ← conexión PostgreSQL con pg
│       ├── sql/                 ← queries SQL explícitas
│       ├── services/            ← lógica de negocio
│       ├── controllers/         ← manejo HTTP
│       ├── routes/              ← definición de endpoints
│       └── middleware/          ← auth JWT + error handler
├── frontend/
│   ├── Dockerfile               ← build React → Nginx
│   ├── nginx.conf               ← proxy /api a backend
│   ├── package.json
│   └── src/
│       ├── pages/               ← Login, Dashboard, Products, Customers, Sales, Reports
│       ├── components/          ← Navbar, Alert, Modal
│       └── services/            ← llamadas axios a la API
├── database/
│   └── init/
│       ├── 01_schema.sql        ← DDL completo
│       ├── 02_seed.sql          ← 25+ registros por tabla
│       └── 03_views_indexes.sql ← vista + 7 índices
└── docs/
    ├── diagrama-er.md
    ├── modelo-relacional.md
    ├── normalizacion.md
    ├── indices.md
    └── rubrica-cumplimiento.md
```

---

## Variables de entorno

El archivo `.env` ya está configurado con los valores requeridos:

```env
DB_USER=proy2
DB_PASSWORD=secret
DB_NAME=tienda_db
DB_HOST=db
DB_PORT=5432
JWT_SECRET=supersecretjwtkey_proy2_2025
PORT=4000
```

---

## Instrucciones para levantar

### Prerequisitos
- Docker Desktop instalado y corriendo

### Levantar el proyecto

```bash
# Desde la carpeta raíz del proyecto (donde está docker-compose.yml)
docker compose up --build
```

La primera vez descargará imágenes y ejecutará los scripts SQL automáticamente.
Esperar hasta ver en consola:
```
proy2_backend  | Backend corriendo en http://localhost:4000
```

### Detener el proyecto

```bash
docker compose down
```

Para eliminar también los datos de la base:
```bash
docker compose down -v
```

---

## URLs

| Servicio  | URL                         |
|-----------|-----------------------------|
| Frontend  | http://localhost:3000       |
| Backend   | http://localhost:4000       |
| API Health| http://localhost:4000/api/health |

---

## Credenciales de prueba

| Usuario   | Contraseña  | Rol     |
|-----------|-------------|---------|
| admin     | admin123    | admin   |
| gerente1  | gerente123  | gerente |
| cajero1   | cajero123   | cajero  |

---

## Funcionalidades implementadas

- **Login / Logout** con JWT (8h de expiración)
- **Dashboard** con navegación al menú principal
- **CRUD Productos**: listar, crear, editar, eliminar; muestra categoría, stock actual y mínimo, alerta de stock bajo
- **CRUD Clientes**: listar, crear, editar, eliminar
- **Registro de Ventas**:
  - Selección de cliente, empleado y método de pago
  - Agregar múltiples productos con cantidad
  - Cálculo automático de subtotal y total
  - Validación de stock (frontend y backend)
  - Ventas recientes visibles en la misma pantalla
- **Reportes SQL** (8 reportes + exportación CSV)
- **Mensajes de éxito y error** visibles en todas las pantallas

---

## Reportes SQL implementados

| # | Tipo            | Descripción                                  | Endpoint |
|---|-----------------|----------------------------------------------|----------|
| 1 | JOIN (3 tablas) | Ventas con cliente y empleado                | GET /api/reports/sales-with-customers-employees |
| 2 | JOIN + STRING_AGG | Productos con categoría y proveedores      | GET /api/reports/products-with-category-provider |
| 3 | JOIN (4 tablas) | Detalle completo de todas las ventas         | GET /api/reports/full-sales-detail |
| 4 | Subquery        | Productos con precio mayor al promedio       | GET /api/reports/products-above-average-price |
| 5 | EXISTS          | Clientes que han realizado al menos una compra | GET /api/reports/customers-with-sales |
| 6 | GROUP BY/HAVING | Productos más vendidos (SUM, COUNT)          | GET /api/reports/products-sold-grouped |
| 7 | CTE (WITH)      | Ranking de productos más vendidos            | GET /api/reports/top-products-cte |
| 8 | VIEW            | Reporte desde `vista_resumen_ventas`         | GET /api/reports/sales-summary-view |
| — | CSV Export      | Descarga CSV del reporte 8                   | GET /api/reports/export/sales-summary-csv |

---

## Transacción explícita (ventas)

El endpoint `POST /api/sales` ejecuta una transacción manual visible en `backend/src/services/sales.service.js`:

```javascript
await client.query('BEGIN');
  // 1. Valida stock con SELECT ... FOR UPDATE
  // 2. Inserta registro en tabla venta
  // 3. Inserta cada línea en detalle_venta
  // 4. Descuenta stock_actual de cada producto
await client.query('COMMIT');

// En caso de error:
await client.query('ROLLBACK');
```

El `FOR UPDATE` bloquea la fila del producto durante la transacción, evitando condiciones de carrera.

---

## Vista SQL

`vista_resumen_ventas` (creada en `03_views_indexes.sql`):

```sql
CREATE OR REPLACE VIEW vista_resumen_ventas AS
SELECT v.id_venta, v.fecha_hora, v.total, v.metodo_pago,
       c.nombres || ' ' || c.apellidos AS cliente, c.nit,
       e.nombres || ' ' || e.apellidos AS empleado, e.puesto,
       COUNT(dv.id_detalle_venta)   AS num_productos,
       COALESCE(SUM(dv.cantidad),0) AS total_unidades
FROM venta v
JOIN cliente c ON v.id_cliente = c.id_cliente
JOIN empleado e ON v.id_empleado = e.id_empleado
LEFT JOIN detalle_venta dv ON v.id_venta = dv.id_venta
GROUP BY ...
```

---

## Exportación CSV

El endpoint `GET /api/reports/export/sales-summary-csv` genera un CSV a partir de la vista `vista_resumen_ventas`:
- Headers tomados de las columnas de la consulta
- Valores envueltos en comillas (manejo de comas internas)
- Header HTTP: `Content-Disposition: attachment; filename="resumen_ventas.csv"`
- En el frontend: fetch con token JWT → blob → descarga automática

---

## Autor

**Esteban de la Peña** — 24171  
Bases de Datos 1 — Universidad del Valle de Guatemala — 2025
