-- ============================================================
-- PROYECTO 3 - BASE DE DATOS 1
-- Ferretería La Confianza
-- 05_stored_procedures.sql — 5 Stored Procedures de negocio
-- ============================================================

-- ── SP 1: sp_registrar_venta ─────────────────────────────────
-- Registra una venta completa con transacción explícita.
-- Valida stock, inserta venta y detalles, descuenta stock.
-- Usa COMMIT / ROLLBACK dentro del PROCEDURE (PostgreSQL 11+).
-- Parámetros INOUT: p_id_venta (resultado), p_error (mensaje).
-- ─────────────────────────────────────────────────────────────
CREATE OR REPLACE PROCEDURE sp_registrar_venta(
    IN    p_id_cliente   INTEGER,
    IN    p_id_empleado  INTEGER,
    IN    p_metodo_pago  VARCHAR(50),
    IN    p_items        JSONB,
    INOUT p_id_venta     INTEGER,
    INOUT p_error        TEXT
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_item          JSONB;
    v_id_producto   INTEGER;
    v_cantidad      INTEGER;
    v_stock_actual  INTEGER;
    v_nombre_prod   VARCHAR;
    v_precio        NUMERIC(10,2);
    v_subtotal      NUMERIC(12,2);
    v_total         NUMERIC(12,2) := 0;
BEGIN
    p_id_venta := NULL;
    p_error    := NULL;

    -- ── Validar que los items no estén vacíos ─────────────────
    IF p_items IS NULL OR jsonb_array_length(p_items) = 0 THEN
        p_error := 'La venta debe incluir al menos un producto';
        ROLLBACK;
        RETURN;
    END IF;

    -- ── Fase 1: Validar stock de todos los productos ──────────
    FOR v_item IN SELECT * FROM jsonb_array_elements(p_items)
    LOOP
        v_id_producto := (v_item->>'id_producto')::INTEGER;
        v_cantidad    := (v_item->>'cantidad')::INTEGER;

        SELECT stock_actual, nombre
          INTO v_stock_actual, v_nombre_prod
          FROM producto
         WHERE id_producto = v_id_producto
           FOR UPDATE;

        IF NOT FOUND THEN
            p_error := 'Producto con ID ' || v_id_producto || ' no existe';
            ROLLBACK;
            RETURN;
        END IF;

        IF v_cantidad <= 0 THEN
            p_error := 'La cantidad para "' || v_nombre_prod || '" debe ser mayor a cero';
            ROLLBACK;
            RETURN;
        END IF;

        IF v_stock_actual < v_cantidad THEN
            p_error := 'Stock insuficiente para "' || v_nombre_prod ||
                       '". Disponible: ' || v_stock_actual ||
                       ', solicitado: ' || v_cantidad;
            ROLLBACK;
            RETURN;
        END IF;
    END LOOP;

    -- ── Fase 2: Insertar registro de venta (total provisional 0) ──
    INSERT INTO venta (total, metodo_pago, id_cliente, id_empleado)
    VALUES (0, p_metodo_pago, p_id_cliente, p_id_empleado)
    RETURNING id_venta INTO p_id_venta;

    -- ── Fase 3: Insertar detalles y descontar stock ───────────
    FOR v_item IN SELECT * FROM jsonb_array_elements(p_items)
    LOOP
        v_id_producto := (v_item->>'id_producto')::INTEGER;
        v_cantidad    := (v_item->>'cantidad')::INTEGER;

        SELECT precio_venta INTO v_precio
          FROM producto WHERE id_producto = v_id_producto;

        v_subtotal := v_precio * v_cantidad;
        v_total    := v_total + v_subtotal;

        INSERT INTO detalle_venta (cantidad, precio_unitario, subtotal, id_venta, id_producto)
        VALUES (v_cantidad, v_precio, v_subtotal, p_id_venta, v_id_producto);

        UPDATE producto
           SET stock_actual = stock_actual - v_cantidad
         WHERE id_producto = v_id_producto;
    END LOOP;

    -- ── Fase 4: Actualizar total real de la venta ─────────────
    UPDATE venta SET total = v_total WHERE id_venta = p_id_venta;

    COMMIT;

EXCEPTION WHEN OTHERS THEN
    p_error    := SQLERRM;
    p_id_venta := NULL;
    ROLLBACK;
END;
$$;

-- ── SP 2: sp_crear_producto ──────────────────────────────────
-- Crea un nuevo producto con validación de parámetros.
-- Parámetros INOUT: p_id_resultado (ID asignado), p_error (mensaje).
-- Demuestra manejo de excepciones y parámetros de entrada/salida.
-- ─────────────────────────────────────────────────────────────
CREATE OR REPLACE PROCEDURE sp_crear_producto(
    IN    p_nombre        VARCHAR(150),
    IN    p_descripcion   TEXT,
    IN    p_precio_venta  NUMERIC(10,2),
    IN    p_stock_actual  INTEGER,
    IN    p_stock_minimo  INTEGER,
    IN    p_id_categoria  INTEGER,
    INOUT p_id_resultado  INTEGER,
    INOUT p_error         TEXT
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_existe_cat INTEGER;
BEGIN
    p_id_resultado := NULL;
    p_error        := NULL;

    -- Validaciones de negocio
    IF p_nombre IS NULL OR TRIM(p_nombre) = '' THEN
        p_error := 'El nombre del producto es obligatorio';
        RETURN;
    END IF;

    IF p_precio_venta IS NULL OR p_precio_venta < 0 THEN
        p_error := 'El precio de venta debe ser mayor o igual a cero';
        RETURN;
    END IF;

    IF p_stock_actual IS NULL OR p_stock_actual < 0 THEN
        p_error := 'El stock actual no puede ser negativo';
        RETURN;
    END IF;

    IF p_stock_minimo IS NULL OR p_stock_minimo < 0 THEN
        p_error := 'El stock mínimo no puede ser negativo';
        RETURN;
    END IF;

    -- Verificar que la categoría existe
    SELECT id_categoria INTO v_existe_cat
      FROM categoria WHERE id_categoria = p_id_categoria;

    IF NOT FOUND THEN
        p_error := 'La categoría con ID ' || p_id_categoria || ' no existe';
        RETURN;
    END IF;

    -- Insertar producto
    INSERT INTO producto (nombre, descripcion, precio_venta, stock_actual, stock_minimo, id_categoria)
    VALUES (TRIM(p_nombre), p_descripcion, p_precio_venta, p_stock_actual, p_stock_minimo, p_id_categoria)
    RETURNING id_producto INTO p_id_resultado;

    COMMIT;

EXCEPTION WHEN OTHERS THEN
    p_error        := SQLERRM;
    p_id_resultado := NULL;
    ROLLBACK;
END;
$$;

-- ── SP 3: sp_actualizar_producto ─────────────────────────────
-- Actualiza los datos de un producto existente con validación.
-- Parámetros INOUT: p_ok (éxito), p_error (mensaje de error).
-- ─────────────────────────────────────────────────────────────
CREATE OR REPLACE PROCEDURE sp_actualizar_producto(
    IN    p_id_producto   INTEGER,
    IN    p_nombre        VARCHAR(150),
    IN    p_descripcion   TEXT,
    IN    p_precio_venta  NUMERIC(10,2),
    IN    p_stock_actual  INTEGER,
    IN    p_stock_minimo  INTEGER,
    IN    p_id_categoria  INTEGER,
    INOUT p_ok            BOOLEAN,
    INOUT p_error         TEXT
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_existe_prod INTEGER;
    v_existe_cat  INTEGER;
BEGIN
    p_ok    := FALSE;
    p_error := NULL;

    -- Verificar que el producto existe
    SELECT id_producto INTO v_existe_prod
      FROM producto WHERE id_producto = p_id_producto;

    IF NOT FOUND THEN
        p_error := 'Producto con ID ' || p_id_producto || ' no encontrado';
        RETURN;
    END IF;

    -- Validar nombre
    IF p_nombre IS NULL OR TRIM(p_nombre) = '' THEN
        p_error := 'El nombre del producto es obligatorio';
        RETURN;
    END IF;

    -- Validar precio
    IF p_precio_venta IS NULL OR p_precio_venta < 0 THEN
        p_error := 'El precio de venta debe ser mayor o igual a cero';
        RETURN;
    END IF;

    -- Verificar que la categoría existe
    SELECT id_categoria INTO v_existe_cat
      FROM categoria WHERE id_categoria = p_id_categoria;

    IF NOT FOUND THEN
        p_error := 'La categoría con ID ' || p_id_categoria || ' no existe';
        RETURN;
    END IF;

    UPDATE producto
       SET nombre       = TRIM(p_nombre),
           descripcion  = p_descripcion,
           precio_venta = p_precio_venta,
           stock_actual = p_stock_actual,
           stock_minimo = p_stock_minimo,
           id_categoria = p_id_categoria
     WHERE id_producto  = p_id_producto;

    p_ok := TRUE;
    COMMIT;

EXCEPTION WHEN OTHERS THEN
    p_error := SQLERRM;
    p_ok    := FALSE;
    ROLLBACK;
END;
$$;

-- ── SP 4: sp_crear_cliente ───────────────────────────────────
-- Crea un nuevo cliente con validación de campos obligatorios.
-- Parámetros INOUT: p_id_cliente (ID asignado), p_error (mensaje).
-- ─────────────────────────────────────────────────────────────
CREATE OR REPLACE PROCEDURE sp_crear_cliente(
    IN    p_nombres     VARCHAR(100),
    IN    p_apellidos   VARCHAR(100),
    IN    p_telefono    VARCHAR(20),
    IN    p_correo      VARCHAR(100),
    IN    p_nit         VARCHAR(20),
    INOUT p_id_cliente  INTEGER,
    INOUT p_error       TEXT
)
LANGUAGE plpgsql
AS $$
BEGIN
    p_id_cliente := NULL;
    p_error      := NULL;

    -- Validaciones
    IF p_nombres IS NULL OR TRIM(p_nombres) = '' THEN
        p_error := 'El nombre del cliente es obligatorio';
        RETURN;
    END IF;

    IF p_apellidos IS NULL OR TRIM(p_apellidos) = '' THEN
        p_error := 'Los apellidos del cliente son obligatorios';
        RETURN;
    END IF;

    INSERT INTO cliente (nombres, apellidos, telefono, correo, nit)
    VALUES (
        TRIM(p_nombres),
        TRIM(p_apellidos),
        NULLIF(TRIM(COALESCE(p_telefono, '')), ''),
        NULLIF(TRIM(COALESCE(p_correo, '')), ''),
        COALESCE(NULLIF(TRIM(COALESCE(p_nit, '')), ''), 'CF')
    )
    RETURNING id_cliente INTO p_id_cliente;

    COMMIT;

EXCEPTION WHEN OTHERS THEN
    p_error      := SQLERRM;
    p_id_cliente := NULL;
    ROLLBACK;
END;
$$;

-- ── SP 5: sp_eliminar_producto ───────────────────────────────
-- Elimina un producto con validación: no permite borrar si tiene
-- ventas asociadas en detalle_venta.
-- Parámetros INOUT: p_ok (éxito), p_error (mensaje).
-- ─────────────────────────────────────────────────────────────
CREATE OR REPLACE PROCEDURE sp_eliminar_producto(
    IN    p_id_producto  INTEGER,
    INOUT p_ok           BOOLEAN,
    INOUT p_error        TEXT
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_ventas_count INTEGER;
    v_nombre_prod  VARCHAR;
BEGIN
    p_ok    := FALSE;
    p_error := NULL;

    -- Verificar que el producto existe
    SELECT nombre INTO v_nombre_prod
      FROM producto WHERE id_producto = p_id_producto;

    IF NOT FOUND THEN
        p_error := 'Producto con ID ' || p_id_producto || ' no encontrado';
        RETURN;
    END IF;

    -- Verificar que no tenga ventas asociadas
    SELECT COUNT(*) INTO v_ventas_count
      FROM detalle_venta
     WHERE id_producto = p_id_producto;

    IF v_ventas_count > 0 THEN
        p_error := 'No se puede eliminar "' || v_nombre_prod ||
                   '" porque tiene ' || v_ventas_count ||
                   ' venta(s) registrada(s). Desactívelo en su lugar.';
        RETURN;
    END IF;

    -- Primero eliminar relaciones con proveedores
    DELETE FROM producto_proveedor WHERE id_producto = p_id_producto;

    -- Luego eliminar el producto
    DELETE FROM producto WHERE id_producto = p_id_producto;

    p_ok := TRUE;
    COMMIT;

EXCEPTION WHEN OTHERS THEN
    p_error := SQLERRM;
    p_ok    := FALSE;
    ROLLBACK;
END;
$$;
