const pool = require('../db/pool');
const SQL  = require('../sql/sales.sql');

/**
 * Registra una venta usando transacción explícita.
 * Muestra claramente BEGIN → validación → INSERT → UPDATE → COMMIT
 * y ROLLBACK en caso de error.
 */
async function createSale({ id_cliente, id_empleado, metodo_pago, items }) {
  const client = await pool.connect();

  try {
    // ── 1. BEGIN ─────────────────────────────────────────────
    await client.query('BEGIN');

    // ── 2. Validar stock suficiente (FOR UPDATE bloquea la fila) ──
    for (const item of items) {
      const { rows } = await client.query(SQL.lockProduct, [item.id_producto]);

      if (rows.length === 0) {
        throw Object.assign(
          new Error(`Producto ID ${item.id_producto} no existe`),
          { status: 404 }
        );
      }

      if (rows[0].stock_actual < item.cantidad) {
        throw Object.assign(
          new Error(
            `Stock insuficiente para "${rows[0].nombre}". ` +
            `Disponible: ${rows[0].stock_actual}, solicitado: ${item.cantidad}`
          ),
          { status: 422 }
        );
      }
    }

    // ── 3. Calcular total y precio unitario por producto ─────
    let total = 0;
    const lineItems = [];

    for (const item of items) {
      const { rows } = await client.query(
        'SELECT precio_venta FROM producto WHERE id_producto = $1',
        [item.id_producto]
      );
      const precio_unitario = parseFloat(rows[0].precio_venta);
      const subtotal        = parseFloat((precio_unitario * item.cantidad).toFixed(2));
      total += subtotal;
      lineItems.push({ ...item, precio_unitario, subtotal });
    }

    total = parseFloat(total.toFixed(2));

    // ── 4. Insertar venta ────────────────────────────────────
    const ventaResult = await client.query(SQL.insertVenta, [
      total, metodo_pago, id_cliente, id_empleado,
    ]);
    const id_venta = ventaResult.rows[0].id_venta;

    // ── 5. Insertar detalles y descontar stock ───────────────
    for (const line of lineItems) {
      await client.query(SQL.insertDetalle, [
        line.cantidad, line.precio_unitario, line.subtotal, id_venta, line.id_producto,
      ]);

      await client.query(SQL.decrementStock, [line.cantidad, line.id_producto]);
    }

    // ── 6. COMMIT ────────────────────────────────────────────
    await client.query('COMMIT');

    return { ...ventaResult.rows[0], items: lineItems };

  } catch (err) {
    // ── 7. ROLLBACK ──────────────────────────────────────────
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

async function getRecent() {
  return (await pool.query(SQL.findRecent)).rows;
}

module.exports = { createSale, getRecent };
