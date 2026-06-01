const Cliente = require('../models/Cliente');
const pool    = require('../db/pool');

// ── Listado: ORM findAll ──────────────────────────────────────
async function getAll() {
  return Cliente.findAll({ order: [['apellidos', 'ASC'], ['nombres', 'ASC']] });
}

// ── Detalle: ORM findByPk ─────────────────────────────────────
async function getById(id) {
  return Cliente.findByPk(id);
}

// ── Crear: stored procedure sp_crear_cliente ──────────────────
async function create(data) {
  const [nombres, apellidos, telefono, correo, nit] = data;

  const res = await pool.query(
    'CALL sp_crear_cliente($1, $2, $3, $4, $5, NULL, NULL)',
    [nombres, apellidos, telefono || null, correo || null, nit || 'CF']
  );

  const { p_id_cliente, p_error } = res.rows[0];

  if (p_error) {
    const err = new Error(p_error);
    err.status = 422;
    throw err;
  }

  return getById(p_id_cliente);
}

// ── Actualizar: ORM update ────────────────────────────────────
async function update(id, data) {
  const [nombres, apellidos, telefono, correo, nit] = data;

  const [count] = await Cliente.update(
    { nombres, apellidos, telefono: telefono || null, correo: correo || null, nit: nit || 'CF' },
    { where: { id_cliente: id } }
  );

  if (count === 0) {
    const err = new Error('Cliente no encontrado');
    err.status = 404;
    throw err;
  }

  return getById(id);
}

// ── Eliminar: ORM destroy ─────────────────────────────────────
async function remove(id) {
  const cliente = await getById(id);
  if (!cliente) {
    const err = new Error('Cliente no encontrado');
    err.status = 404;
    throw err;
  }

  await Cliente.destroy({ where: { id_cliente: id } });
  return { id_cliente: parseInt(id), eliminado: true };
}

module.exports = { getAll, getById, create, update, remove };
