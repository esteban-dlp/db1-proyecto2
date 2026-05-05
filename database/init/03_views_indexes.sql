-- ============================================================
-- 03_views_indexes.sql — Vistas e índices explícitos
-- ============================================================

-- ── VISTA: vista_resumen_ventas ─────────────────────────────
CREATE OR REPLACE VIEW vista_resumen_ventas AS
SELECT
    v.id_venta,
    v.fecha_hora,
    v.total,
    v.metodo_pago,
    c.nombres || ' ' || c.apellidos  AS cliente,
    c.nit,
    e.nombres || ' ' || e.apellidos  AS empleado,
    e.puesto,
    COUNT(dv.id_detalle_venta)        AS num_productos,
    COALESCE(SUM(dv.cantidad), 0)     AS total_unidades
FROM venta v
JOIN cliente      c  ON v.id_cliente  = c.id_cliente
JOIN empleado     e  ON v.id_empleado = e.id_empleado
LEFT JOIN detalle_venta dv ON v.id_venta = dv.id_venta
GROUP BY
    v.id_venta, v.fecha_hora, v.total, v.metodo_pago,
    c.nombres, c.apellidos, c.nit,
    e.nombres, e.apellidos, e.puesto
ORDER BY v.fecha_hora DESC;

-- ── ÍNDICES explícitos ───────────────────────────────────────

-- Búsqueda rápida de productos por nombre
CREATE INDEX idx_producto_nombre
    ON producto (nombre);

-- Búsqueda de productos por categoría (FK join frecuente)
CREATE INDEX idx_producto_id_categoria
    ON producto (id_categoria);

-- Búsqueda de ventas por fecha
CREATE INDEX idx_venta_fecha_hora
    ON venta (fecha_hora DESC);

-- Join entre detalle_venta y venta
CREATE INDEX idx_detalle_venta_id_venta
    ON detalle_venta (id_venta);

-- Join entre detalle_venta y producto
CREATE INDEX idx_detalle_venta_id_producto
    ON detalle_venta (id_producto);

-- Búsqueda de clientes por apellidos
CREATE INDEX idx_cliente_apellidos
    ON cliente (apellidos);

-- Búsqueda de usuarios por username (ya tiene UNIQUE, índice implícito)
-- Añadimos índice en rol para filtros por rol
CREATE INDEX idx_usuario_rol
    ON usuario (rol);
