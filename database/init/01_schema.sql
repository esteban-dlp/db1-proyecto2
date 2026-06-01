-- ============================================================
-- PROYECTO 2 - BASE DE DATOS 1
-- Ferretería La Confianza
-- 01_schema.sql — DDL completo
-- ============================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ── Limpieza segura ──────────────────────────────────────────
DROP TABLE IF EXISTS detalle_venta      CASCADE;
DROP TABLE IF EXISTS venta              CASCADE;
DROP TABLE IF EXISTS producto_proveedor CASCADE;
DROP TABLE IF EXISTS producto           CASCADE;
DROP TABLE IF EXISTS categoria          CASCADE;
DROP TABLE IF EXISTS proveedor          CASCADE;
DROP TABLE IF EXISTS cliente            CASCADE;
DROP TABLE IF EXISTS empleado           CASCADE;
DROP TABLE IF EXISTS usuario            CASCADE;

-- ── categoria ────────────────────────────────────────────────
CREATE TABLE categoria (
    id_categoria  SERIAL       PRIMARY KEY,
    nombre        VARCHAR(100) NOT NULL,
    descripcion   TEXT
);

-- ── proveedor ────────────────────────────────────────────────
CREATE TABLE proveedor (
    id_proveedor  SERIAL       PRIMARY KEY,
    nombre        VARCHAR(150) NOT NULL,
    telefono      VARCHAR(20),
    correo        VARCHAR(100),
    direccion     TEXT
);

-- ── producto ─────────────────────────────────────────────────
CREATE TABLE producto (
    id_producto   SERIAL          PRIMARY KEY,
    nombre        VARCHAR(150)    NOT NULL,
    descripcion   TEXT,
    precio_venta  NUMERIC(10,2)   NOT NULL CHECK (precio_venta  >= 0),
    stock_actual  INTEGER         NOT NULL DEFAULT 0 CHECK (stock_actual >= 0),
    stock_minimo  INTEGER         NOT NULL DEFAULT 0 CHECK (stock_minimo >= 0),
    id_categoria  INTEGER         NOT NULL REFERENCES categoria(id_categoria)
);

-- ── cliente ──────────────────────────────────────────────────
CREATE TABLE cliente (
    id_cliente  SERIAL      PRIMARY KEY,
    nombres     VARCHAR(100) NOT NULL,
    apellidos   VARCHAR(100) NOT NULL,
    telefono    VARCHAR(20),
    correo      VARCHAR(100),
    nit         VARCHAR(20)  DEFAULT 'CF'
);

-- ── empleado ─────────────────────────────────────────────────
CREATE TABLE empleado (
    id_empleado  SERIAL      PRIMARY KEY,
    nombres      VARCHAR(100) NOT NULL,
    apellidos    VARCHAR(100) NOT NULL,
    puesto       VARCHAR(80)  NOT NULL,
    telefono     VARCHAR(20),
    correo       VARCHAR(100)
);

-- ── venta ────────────────────────────────────────────────────
CREATE TABLE venta (
    id_venta    SERIAL          PRIMARY KEY,
    fecha_hora  TIMESTAMP       NOT NULL DEFAULT NOW(),
    total       NUMERIC(12,2)   NOT NULL DEFAULT 0 CHECK (total  >= 0),
    metodo_pago VARCHAR(50)     NOT NULL DEFAULT 'Efectivo'
                                CHECK (metodo_pago IN ('Efectivo','Tarjeta','Transferencia')),
    id_cliente  INTEGER         NOT NULL REFERENCES cliente(id_cliente),
    id_empleado INTEGER         NOT NULL REFERENCES empleado(id_empleado)
);

-- ── detalle_venta ────────────────────────────────────────────
CREATE TABLE detalle_venta (
    id_detalle_venta  SERIAL         PRIMARY KEY,
    cantidad          INTEGER        NOT NULL CHECK (cantidad       >  0),
    precio_unitario   NUMERIC(10,2)  NOT NULL CHECK (precio_unitario >= 0),
    subtotal          NUMERIC(12,2)  NOT NULL CHECK (subtotal       >= 0),
    id_venta          INTEGER        NOT NULL REFERENCES venta(id_venta) ON DELETE CASCADE,
    id_producto       INTEGER        NOT NULL REFERENCES producto(id_producto)
);

-- ── producto_proveedor ───────────────────────────────────────
CREATE TABLE producto_proveedor (
    id_producto_proveedor    SERIAL        PRIMARY KEY,
    precio_compra_referencia NUMERIC(10,2) NOT NULL CHECK (precio_compra_referencia >= 0),
    id_producto              INTEGER       NOT NULL REFERENCES producto(id_producto),
    id_proveedor             INTEGER       NOT NULL REFERENCES proveedor(id_proveedor),
    UNIQUE (id_producto, id_proveedor)
);

-- ── usuario ──────────────────────────────────────────────────
CREATE TABLE usuario (
    id_usuario    SERIAL      PRIMARY KEY,
    username      VARCHAR(50) NOT NULL UNIQUE,
    password_hash TEXT        NOT NULL,
    rol           VARCHAR(30) NOT NULL DEFAULT 'cajero'
                              CHECK (rol IN ('admin','gerente','cajero','bodeguero','reportes'))
);
