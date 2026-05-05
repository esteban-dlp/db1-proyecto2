# Índices — Ferretería La Confianza

Todos los índices se crean explícitamente en `database/init/03_views_indexes.sql`.

| Índice                          | Tabla          | Columna(s)       | Tipo   | Justificación |
|---------------------------------|----------------|------------------|--------|---------------|
| `idx_producto_nombre`           | producto       | nombre           | BTREE  | Búsqueda por nombre en CRUD y autocompletado de ventas. |
| `idx_producto_id_categoria`     | producto       | id_categoria     | BTREE  | JOIN frecuente con `categoria` en reporte 2. |
| `idx_venta_fecha_hora`          | venta          | fecha_hora DESC  | BTREE  | ORDER BY en todos los reportes de ventas; mejora paginación. |
| `idx_detalle_venta_id_venta`    | detalle_venta  | id_venta         | BTREE  | JOIN obligatorio en todos los reportes de detalle. |
| `idx_detalle_venta_id_producto` | detalle_venta  | id_producto      | BTREE  | JOIN y GROUP BY en reportes 6 y 7 (productos vendidos). |
| `idx_cliente_apellidos`         | cliente        | apellidos        | BTREE  | ORDER BY y búsquedas en la lista de clientes. |
| `idx_usuario_rol`               | usuario        | rol              | BTREE  | Filtro por rol en administración de usuarios. |

> PostgreSQL también crea índices implícitos para todas las columnas `UNIQUE` (username en usuario) y `PRIMARY KEY` en cada tabla.

## Impacto esperado

Los índices en `id_venta` e `id_producto` de `detalle_venta` son los más relevantes para el rendimiento, ya que los reportes 3, 6 y 7 hacen JOINs masivos sobre esa tabla. El índice en `fecha_hora` mejora significativamente la carga del reporte de ventas ordenado cronológicamente.
