# Rúbrica de Cumplimiento — Proyecto 2

| Criterio | Estado | Evidencia |
|----------|--------|-----------|
| **Base de Datos** | | |
| DDL completo con todas las tablas del DER | ✅ | `database/init/01_schema.sql` |
| PRIMARY KEY en todas las tablas | ✅ | `01_schema.sql` — todas usan `SERIAL PRIMARY KEY` |
| FOREIGN KEY con integridad referencial | ✅ | `01_schema.sql` — REFERENCES en producto, venta, detalle_venta, producto_proveedor |
| NOT NULL en campos obligatorios | ✅ | `01_schema.sql` — nombre, precio_venta, cantidad, etc. |
| CHECK constraints de validación | ✅ | precio_venta≥0, stock_actual≥0, cantidad>0, subtotal≥0, total≥0 |
| DEFAULT en columnas que aplica | ✅ | fecha_hora=NOW(), stock_actual=0, nit='CF', metodo_pago='Efectivo' |
| Tipos de datos correctos | ✅ | NUMERIC para dinero, INTEGER para cantidades, TIMESTAMP, TEXT, VARCHAR |
| 25+ registros por tabla | ✅ | `database/init/02_seed.sql` — 10 cat, 25 prov, 30 prod, 25 cli, 25 emp, 25 usr, 30 ven, 65 det, 60 pp |
| Índices explícitos en ≥2 columnas | ✅ | `03_views_indexes.sql` — 7 índices explícitos |
| VIEW para resumen de ventas | ✅ | `vista_resumen_ventas` en `03_views_indexes.sql` |
| **Backend** | | |
| API REST con Express | ✅ | `backend/src/index.js` |
| Driver pg (sin ORM) | ✅ | `backend/src/db/pool.js` — Pool de pg |
| SQL explícito en archivos dedicados | ✅ | `backend/src/sql/*.sql.js` |
| Rutas, controladores, servicios separados | ✅ | `backend/src/routes/`, `controllers/`, `services/` |
| Respuestas JSON claras | ✅ | Todos los controladores usan res.json() |
| Manejo de errores con middleware | ✅ | `backend/src/middleware/error.middleware.js` |
| Variables de entorno | ✅ | `dotenv`, `.env.example`, `.env` |
| Autenticación JWT | ✅ | `auth.middleware.js`, token en cada ruta protegida |
| POST /api/auth/login | ✅ | `auth.routes.js` |
| POST /api/auth/logout | ✅ | `auth.routes.js` |
| GET/POST/PUT/DELETE /api/products | ✅ | `products.routes.js` |
| GET/POST/PUT/DELETE /api/customers | ✅ | `customers.routes.js` |
| GET /api/employees | ✅ | `employees.routes.js` |
| GET /api/categories | ✅ | `categories.routes.js` |
| POST /api/sales | ✅ | `sales.routes.js` |
| 8 endpoints de reportes | ✅ | `reports.routes.js` |
| GET /api/reports/export/sales-summary-csv | ✅ | `reports.routes.js` + `reports.controller.js` |
| **Transacción Explícita** | | |
| BEGIN visible en código | ✅ | `sales.service.js` línea: `await client.query('BEGIN')` |
| COMMIT visible en código | ✅ | `sales.service.js` línea: `await client.query('COMMIT')` |
| ROLLBACK visible en código | ✅ | `sales.service.js` línea: `await client.query('ROLLBACK')` en catch |
| Validar stock antes de insertar | ✅ | `sales.service.js` — FOR UPDATE + stock check |
| Insertar venta | ✅ | `SQL.insertVenta` en transacción |
| Insertar detalles de venta | ✅ | `SQL.insertDetalle` en loop dentro de transacción |
| Descontar stock | ✅ | `SQL.decrementStock` en loop dentro de transacción |
| **Reportes SQL** | | |
| JOIN: ventas + cliente + empleado | ✅ | `reports.sql.js` → `salesWithCustomersEmployees` |
| JOIN: productos + categoría + proveedor | ✅ | `reports.sql.js` → `productsWithCategoryProvider` |
| JOIN: detalle completo (4 tablas) | ✅ | `reports.sql.js` → `fullSalesDetail` |
| Subquery: precio > promedio | ✅ | `reports.sql.js` → `productsAboveAvgPrice` |
| Subquery EXISTS: clientes con compras | ✅ | `reports.sql.js` → `customersWithSales` |
| GROUP BY/HAVING: unidades vendidas | ✅ | `reports.sql.js` → `productsSoldGrouped` |
| CTE WITH: ranking productos | ✅ | `reports.sql.js` → `topProductsCte` |
| VIEW: vista_resumen_ventas | ✅ | `reports.sql.js` → `salesSummaryView` |
| **Frontend** | | |
| Login | ✅ | `frontend/src/pages/Login.jsx` |
| Logout | ✅ | `Navbar.jsx` — botón Salir llama POST /logout |
| Menú principal / Dashboard | ✅ | `frontend/src/pages/Dashboard.jsx` |
| CRUD productos (listar, crear, editar, eliminar) | ✅ | `frontend/src/pages/Products.jsx` |
| Muestra categoría, stock actual, stock mínimo | ✅ | tabla de productos con todas las columnas |
| CRUD clientes | ✅ | `frontend/src/pages/Customers.jsx` |
| Registro de ventas | ✅ | `frontend/src/pages/Sales.jsx` |
| Selección de cliente, empleado, método de pago | ✅ | formulario en `Sales.jsx` |
| Agregar múltiples productos con cantidad | ✅ | sección "Agregar Producto" en `Sales.jsx` |
| Calcular subtotal y total automáticamente | ✅ | lógica en `Sales.jsx` |
| Validar stock suficiente (frontend y backend) | ✅ | `Sales.jsx` + `sales.service.js` |
| Guardar venta y descontar stock | ✅ | transacción en `sales.service.js` |
| Pantalla de 8 reportes SQL | ✅ | `frontend/src/pages/Reports.jsx` |
| Exportar a CSV | ✅ | botón "Exportar CSV" en `Reports.jsx` |
| Mensajes de error y éxito visibles | ✅ | componente `Alert.jsx` usado en todas las páginas |
| **Infraestructura** | | |
| Docker Compose | ✅ | `docker-compose.yml` — 3 servicios: db, backend, frontend |
| Levanta con `docker compose up` | ✅ | docker-compose.yml con healthcheck y depends_on |
| Base de datos se inicializa automáticamente | ✅ | volumen `/docker-entrypoint-initdb.d` en servicio db |
| Variables de entorno sin hardcodear | ✅ | `.env.example` + `.env` con DB_USER=proy2 / DB_PASSWORD=secret |
| Frontend servido por nginx con proxy /api | ✅ | `frontend/nginx.conf` + `frontend/Dockerfile` |
| **Documentación** | | |
| DER en Mermaid | ✅ | `docs/diagrama-er.md` |
| Modelo relacional | ✅ | `docs/modelo-relacional.md` |
| Normalización 1FN, 2FN, 3FN | ✅ | `docs/normalizacion.md` |
| Índices explicados | ✅ | `docs/indices.md` |
| Rúbrica de cumplimiento | ✅ | este archivo |
| README completo | ✅ | `README.md` |
