-- ============================================================
-- PROYECTO 3 - BASE DE DATOS 1
-- Ferretería La Confianza
-- 04_roles_permisos.sql — Roles de DBMS y permisos granulares
-- ============================================================

-- ── Limpieza de roles existentes ─────────────────────────────
DO $$
BEGIN
    IF EXISTS (SELECT FROM pg_roles WHERE rolname = 'rol_admin')      THEN DROP ROLE rol_admin;      END IF;
    IF EXISTS (SELECT FROM pg_roles WHERE rolname = 'rol_gerente')    THEN DROP ROLE rol_gerente;    END IF;
    IF EXISTS (SELECT FROM pg_roles WHERE rolname = 'rol_cajero')     THEN DROP ROLE rol_cajero;     END IF;
    IF EXISTS (SELECT FROM pg_roles WHERE rolname = 'rol_bodeguero')  THEN DROP ROLE rol_bodeguero;  END IF;
    IF EXISTS (SELECT FROM pg_roles WHERE rolname = 'rol_reportes')   THEN DROP ROLE rol_reportes;   END IF;
END $$;

-- ── Crear los 5 roles del negocio ────────────────────────────
CREATE ROLE rol_admin;
CREATE ROLE rol_gerente;
CREATE ROLE rol_cajero;
CREATE ROLE rol_bodeguero;
CREATE ROLE rol_reportes;

-- ── rol_admin: acceso total a todas las tablas ───────────────
GRANT ALL PRIVILEGES ON ALL TABLES    IN SCHEMA public TO rol_admin;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO rol_admin;
GRANT ALL PRIVILEGES ON ALL FUNCTIONS IN SCHEMA public TO rol_admin;

-- ── rol_gerente: gestión de catálogo + lectura de ventas ─────
-- Puede leer, insertar, actualizar y eliminar en tablas del catálogo
GRANT SELECT, INSERT, UPDATE, DELETE
    ON TABLE producto, categoria, proveedor, producto_proveedor, cliente, empleado
    TO rol_gerente;
-- Puede leer ventas y usuarios, insertar ventas (aprobar, analizar)
GRANT SELECT
    ON TABLE venta, detalle_venta, usuario, vista_resumen_ventas
    TO rol_gerente;
GRANT INSERT
    ON TABLE venta, detalle_venta
    TO rol_gerente;
-- Secuencias para generar IDs
GRANT USAGE, SELECT, UPDATE
    ON ALL SEQUENCES IN SCHEMA public
    TO rol_gerente;

-- ── rol_cajero: consulta de catálogo + registro de ventas ────
-- Solo lee productos, categorías, clientes y empleados
GRANT SELECT
    ON TABLE producto, categoria, cliente, empleado
    TO rol_cajero;
-- Puede crear ventas y sus detalles
GRANT SELECT, INSERT
    ON TABLE venta, detalle_venta
    TO rol_cajero;
GRANT USAGE, SELECT
    ON SEQUENCE venta_id_venta_seq, detalle_venta_id_detalle_venta_seq
    TO rol_cajero;
-- Necesita actualizar stock al vender
GRANT UPDATE (stock_actual)
    ON TABLE producto
    TO rol_cajero;

-- ── rol_bodeguero: gestión de inventario ─────────────────────
-- Lee productos, categorías y proveedores
GRANT SELECT
    ON TABLE producto, categoria, proveedor, producto_proveedor
    TO rol_bodeguero;
-- Solo puede actualizar el stock (no precio ni otros campos)
GRANT UPDATE (stock_actual, stock_minimo)
    ON TABLE producto
    TO rol_bodeguero;

-- ── rol_reportes: solo lectura total (para análisis) ─────────
GRANT SELECT ON ALL TABLES    IN SCHEMA public TO rol_reportes;
GRANT SELECT ON vista_resumen_ventas            TO rol_reportes;

-- ── Revocar permisos sensibles de roles no-admin ─────────────
-- El gerente NO puede borrar ventas ni modificar usuarios
REVOKE DELETE ON TABLE venta, detalle_venta FROM rol_gerente;
REVOKE ALL    ON TABLE usuario               FROM rol_gerente;
GRANT  SELECT ON TABLE usuario               TO  rol_gerente;

-- El cajero NO puede ver ni modificar usuarios
REVOKE ALL ON TABLE usuario FROM rol_cajero;

-- El bodeguero NO puede ver ventas, clientes, empleados ni usuarios
REVOKE ALL ON TABLE venta, detalle_venta, cliente, empleado, usuario FROM rol_bodeguero;

-- El rol de reportes NO puede modificar nada (solo SELECT, ya concedido)

-- ── Asignar roles al usuario de aplicación (proy3) ───────────
GRANT rol_admin     TO proy3;
GRANT rol_gerente   TO proy3;
GRANT rol_cajero    TO proy3;
GRANT rol_bodeguero TO proy3;
GRANT rol_reportes  TO proy3;

-- ── Comentario de documentación ──────────────────────────────
COMMENT ON ROLE rol_admin     IS 'Acceso total: gestión completa del sistema';
COMMENT ON ROLE rol_gerente   IS 'Gestión de catálogo, clientes, empleados; lectura de ventas';
COMMENT ON ROLE rol_cajero    IS 'Consulta de catálogo; registro de nuevas ventas';
COMMENT ON ROLE rol_bodeguero IS 'Lectura de inventario; actualización de stock';
COMMENT ON ROLE rol_reportes  IS 'Lectura de todas las tablas y vistas para análisis';
