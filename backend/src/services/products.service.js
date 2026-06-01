const pool      = require('../db/pool');
const Producto  = require('../models/Producto');
const Categoria = require('../models/Categoria');

function normalize(instance) {
  if (!instance) return null;
  const p = instance.toJSON();
  return {
    id_producto:  p.id_producto,
    nombre:       p.nombre,
    descripcion:  p.descripcion,
    precio_venta: p.precio_venta,
    stock_actual: p.stock_actual,
    stock_minimo: p.stock_minimo,
    id_categoria: p.id_categoria,
    categoria:    p.categoria ? p.categoria.nombre : null,
  };
}

// ── Listado: ORM findAll con join a categoría ─────────────────
async function getAll() {
  const rows = await Producto.findAll({
    include: [{ model: Categoria, as: 'categoria', attributes: ['nombre'] }],
    order:   [['nombre', 'ASC']],
  });
  return rows.map(normalize);
}

// ── Detalle: ORM findByPk con join ───────────────────────────
async function getById(id) {
  const row = await Producto.findByPk(id, {
    include: [{ model: Categoria, as: 'categoria', attributes: ['nombre'] }],
  });
  return normalize(row);
}

// ── Crear: stored procedure sp_crear_producto ─────────────────
async function create(data) {
  const { nombre, descripcion, precio_venta, stock_actual, stock_minimo, id_categoria } = data;

  const res = await pool.query(
    'CALL sp_crear_producto($1, $2, $3, $4, $5, $6, NULL, NULL)',
    [nombre, descripcion || null, precio_venta, stock_actual || 0, stock_minimo || 0, id_categoria]
  );

  const { p_id_resultado, p_error } = res.rows[0];

  if (p_error) {
    const err = new Error(p_error);
    err.status = 422;
    throw err;
  }

  return getById(p_id_resultado);
}

// ── Actualizar: stored procedure sp_actualizar_producto ───────
async function update(id, data) {
  const { nombre, descripcion, precio_venta, stock_actual, stock_minimo, id_categoria } = data;

  const res = await pool.query(
    'CALL sp_actualizar_producto($1, $2, $3, $4, $5, $6, $7, NULL, NULL)',
    [id, nombre, descripcion || null, precio_venta, stock_actual || 0, stock_minimo || 0, id_categoria]
  );

  const { p_ok, p_error } = res.rows[0];

  if (!p_ok || p_error) {
    const err = new Error(p_error || 'Error al actualizar el producto');
    err.status = 422;
    throw err;
  }

  return getById(id);
}

// ── Eliminar: stored procedure sp_eliminar_producto ───────────
async function remove(id) {
  const res = await pool.query(
    'CALL sp_eliminar_producto($1, NULL, NULL)',
    [id]
  );

  const { p_ok, p_error } = res.rows[0];

  if (!p_ok || p_error) {
    const err = new Error(p_error || 'Error al eliminar el producto');
    err.status = p_error && p_error.includes('venta') ? 409 : 422;
    throw err;
  }

  return { id_producto: parseInt(id), eliminado: true };
}

module.exports = { getAll, getById, create, update, remove };
