const pool = require('../db/pool');
const SQL  = require('../sql/sales.sql');

// ── Registrar venta: invoca sp_registrar_venta ────────────────
// El SP maneja BEGIN / COMMIT / ROLLBACK internamente.
async function createSale({ id_cliente, id_empleado, metodo_pago, items }) {
  const itemsJson = JSON.stringify(
    items.map(i => ({ id_producto: i.id_producto, cantidad: i.cantidad }))
  );

  const res = await pool.query(
    'CALL sp_registrar_venta($1, $2, $3, $4, NULL, NULL)',
    [id_cliente, id_empleado, metodo_pago, itemsJson]
  );

  const { p_id_venta, p_error } = res.rows[0];

  if (p_error) {
    const isStock = p_error.toLowerCase().includes('stock') || p_error.toLowerCase().includes('insuficiente');
    const err = new Error(p_error);
    err.status = isStock ? 422 : 400;
    throw err;
  }

  const venta = await pool.query(SQL.findById, [p_id_venta]);
  return venta.rows[0];
}

async function getRecent() {
  return (await pool.query(SQL.findRecent)).rows;
}

module.exports = { createSale, getRecent };
