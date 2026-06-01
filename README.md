# Proyecto 3 — Base de Datos 1
## Ferretería La Confianza — Sistema de Inventario y Ventas con Seguridad por Roles

---

## Descripción

Extensión del Proyecto 2. Agrega seguridad a nivel de base de datos mediante un esquema de 5 roles con permisos granulares, 5 stored procedures con transacciones explícitas, y ORM (Sequelize) para operaciones CRUD. Todo el inventario del Proyecto 2 sigue funcional.

---

## Stack

| Capa       | Tecnología                      |
|------------|---------------------------------|
| Frontend   | React 18 + Vite + Nginx         |
| Backend    | Node.js 18 + Express 4          |
| ORM        | Sequelize 6 (PostgreSQL dialect) |
| Base datos | PostgreSQL 15                   |
| Auth       | JWT + pgcrypto (bcrypt)         |
| Deploy     | Docker Compose                  |

---

## Estructura de carpetas

```
proyecto2/
├── docker-compose.yml
├── .env                            ← variables de entorno activas
├── .env.example                    ← plantilla
├── README.md
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│       ├── index.js
│       ├── db/
│       │   ├── pool.js             ← conexión pg para raw SQL y SPs
│       │   └── sequelize.js        ← instancia Sequelize (ORM)
│       ├── models/                 ← modelos Sequelize
│       │   ├── Producto.js
│       │   ├── Cliente.js
│       │   └── Categoria.js
│       ├── sql/                    ← queries SQL explícitas (reportes)
│       ├── services/               ← lógica de negocio (ORM + SPs)
│       ├── controllers/
│       ├── routes/                 ← endpoints con auth + requireRole
│       └── middleware/
│           ├── auth.middleware.js  ← JWT
│           ├── role.middleware.js  ← autorización por rol
│           └── error.middleware.js
├── frontend/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── src/
│       ├── pages/                  ← protegidas por RoleRoute
│       └── components/
├── database/
│   └── init/
│       ├── 01_schema.sql           ← DDL (5 roles en CHECK de usuario)
│       ├── 02_seed.sql             ← datos + 1 usuario por cada rol
│       ├── 03_views_indexes.sql    ← vista + índices
│       ├── 04_roles_permisos.sql   ← CREATE ROLE + GRANT + REVOKE
│       └── 05_stored_procedures.sql← 5 stored procedures
└── docs/
    ├── roles.md                    ← esquema completo de roles y permisos
    ├── diagrama-er.md
    ├── modelo-relacional.md
    ├── normalizacion.md
    └── indices.md
```

---

## Variables de entorno

```env
DB_USER=proy3
DB_PASSWORD=secret
DB_NAME=tienda_db
DB_HOST=db
DB_PORT=5432
JWT_SECRET=supersecretjwtkey_proy3_2026
PORT=4000
```

> **Importante:** Las credenciales `proy3 / secret` son requeridas por la rúbrica de evaluación.

---

## Levantar desde cero

### Prerequisito
- Docker Desktop instalado y corriendo

### Levantar
```bash
# Desde la carpeta raíz del proyecto
docker compose up --build
```

La primera vez ejecuta automáticamente los 5 scripts SQL en orden:
1. `01_schema.sql` — tablas
2. `02_seed.sql` — datos de prueba
3. `03_views_indexes.sql` — vista + índices
4. `04_roles_permisos.sql` — 5 roles en DBMS con GRANT/REVOKE
5. `05_stored_procedures.sql` — 5 stored procedures

Esperar hasta ver:
```
proy3_backend  | Backend corriendo en http://localhost:4000
```

### Detener
```bash
docker compose down
```

Para eliminar también los datos:
```bash
docker compose down -v
```

---

## URLs

| Servicio   | URL                              |
|------------|----------------------------------|
| Frontend   | http://localhost:3000            |
| Backend    | http://localhost:4000            |
| API Health | http://localhost:4000/api/health |

---

## Credenciales de prueba — un usuario por cada rol

| Usuario | Contraseña | Rol | Acceso |
|---------|------------|-----|--------|
| `admin` | `admin123` | Administrador | Todo el sistema |
| `gerente1` | `gerente123` | Gerente | Catálogo + lectura de ventas |
| `cajero1` | `cajero123` | Cajero | Ver productos/clientes + registrar ventas |
| `bodeguero1` | `bodega123` | Bodeguero | Solo ver productos |
| `reportes1` | `rep123` | Reportes | Solo reportes SQL |

---

## I. Seguridad y Roles (55 pts)

### 5 Roles en el DBMS

Definidos en `database/init/04_roles_permisos.sql` con `CREATE ROLE`, `GRANT` y `REVOKE`:

| Rol DBMS | Descripción |
|----------|-------------|
| `rol_admin` | ALL PRIVILEGES en todas las tablas y secuencias |
| `rol_gerente` | SELECT/INSERT/UPDATE/DELETE en catálogo; SELECT en ventas |
| `rol_cajero` | SELECT en catálogo; INSERT en ventas; UPDATE de stock |
| `rol_bodeguero` | SELECT en productos/categorías; UPDATE de stock únicamente |
| `rol_reportes` | SELECT en todas las tablas y vistas |

Ver `docs/roles.md` para la tabla completa de permisos por tabla.

### Protección de rutas por rol

**Backend (middleware):**
- `GET /api/products` — todos los roles
- `POST/PUT /api/products` — admin, gerente
- `DELETE /api/products/:id` — solo admin
- `GET /api/customers` — admin, gerente, cajero
- `POST/PUT/DELETE /api/customers` — admin, gerente
- `POST /api/sales` — admin, gerente, cajero
- `GET /api/reports/*` — admin, gerente, reportes

**Frontend (RoleRoute):**
- Dashboard muestra solo las cards accesibles para el rol
- Navbar muestra solo los links accesibles
- Botones Crear/Editar/Eliminar ocultos para roles sin permiso

---

## II. Stored Procedures y ORM (45 pts)

### 5 Stored Procedures (invocados desde backend)

Definidos en `database/init/05_stored_procedures.sql`, llamados desde los servicios Node.js con `pool.query('CALL sp_nombre(...)')`:

| # | Stored Procedure | Invocado desde |
|---|-----------------|----------------|
| 1 | `sp_registrar_venta(id_cliente, id_empleado, metodo_pago, items_json, INOUT id_venta, INOUT error)` | `sales.service.js` |
| 2 | `sp_crear_producto(nombre, ..., INOUT id_resultado, INOUT error)` | `products.service.js` |
| 3 | `sp_actualizar_producto(id, nombre, ..., INOUT ok, INOUT error)` | `products.service.js` |
| 4 | `sp_crear_cliente(nombres, apellidos, ..., INOUT id_cliente, INOUT error)` | `customers.service.js` |
| 5 | `sp_eliminar_producto(id_producto, INOUT ok, INOUT error)` | `products.service.js` |

**Transacción con ROLLBACK:** `sp_registrar_venta` es un `PROCEDURE` PostgreSQL que ejecuta `COMMIT` al éxito o `ROLLBACK` en cualquier error (stock insuficiente, producto inexistente, etc.).

**Parámetros INOUT + excepciones:** Todos los SPs tienen parámetros `INOUT` de salida y bloque `EXCEPTION WHEN OTHERS THEN ROLLBACK`.

### ORM — Sequelize

Configurado en `backend/src/db/sequelize.js`. Modelos: `Producto`, `Cliente`, `Categoria`.

Operaciones CRUD vía ORM:

| Operación | Método Sequelize | Archivo |
|-----------|-----------------|---------|
| Listar productos | `Producto.findAll()` con include Categoria | `products.service.js` |
| Producto por ID | `Producto.findByPk()` | `products.service.js` |
| Listar clientes | `Cliente.findAll()` | `customers.service.js` |
| Cliente por ID | `Cliente.findByPk()` | `customers.service.js` |
| Actualizar cliente | `Cliente.update()` | `customers.service.js` |
| Eliminar cliente | `Cliente.destroy()` | `customers.service.js` |

---

## Reportes SQL (del Proyecto 2)

| # | Tipo | Descripción | Endpoint |
|---|------|-------------|----------|
| 1 | JOIN 3 tablas | Ventas con cliente y empleado | `GET /api/reports/sales-with-customers-employees` |
| 2 | JOIN + STRING_AGG | Productos con categoría y proveedores | `GET /api/reports/products-with-category-provider` |
| 3 | JOIN 4 tablas | Detalle completo de ventas | `GET /api/reports/full-sales-detail` |
| 4 | Subquery | Productos sobre precio promedio | `GET /api/reports/products-above-average-price` |
| 5 | EXISTS | Clientes con al menos una compra | `GET /api/reports/customers-with-sales` |
| 6 | GROUP BY/HAVING | Productos más vendidos | `GET /api/reports/products-sold-grouped` |
| 7 | CTE (WITH) | Ranking de productos | `GET /api/reports/top-products-cte` |
| 8 | VIEW | Reporte desde vista_resumen_ventas | `GET /api/reports/sales-summary-view` |
| — | CSV | Exportación CSV del reporte 8 | `GET /api/reports/export/sales-summary-csv` |

---

## Autor

**Esteban de la Peña** — 24171  
Bases de Datos 1 — Universidad del Valle de Guatemala — 2026
