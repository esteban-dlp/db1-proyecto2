const svc = require('../services/customers.service');

async function getAll(req, res, next) {
  try { res.json(await svc.getAll()); } catch (e) { next(e); }
}

async function getById(req, res, next) {
  try {
    const row = await svc.getById(req.params.id);
    if (!row) return res.status(404).json({ error: 'Cliente no encontrado' });
    res.json(row);
  } catch (e) { next(e); }
}

async function create(req, res, next) {
  try {
    const { nombres, apellidos, telefono, correo, nit } = req.body;
    const row = await svc.create([nombres, apellidos, telefono, correo, nit || 'CF']);
    res.status(201).json(row);
  } catch (e) { next(e); }
}

async function update(req, res, next) {
  try {
    const { nombres, apellidos, telefono, correo, nit } = req.body;
    const row = await svc.update(req.params.id, [nombres, apellidos, telefono, correo, nit || 'CF']);
    if (!row) return res.status(404).json({ error: 'Cliente no encontrado' });
    res.json(row);
  } catch (e) { next(e); }
}

async function remove(req, res, next) {
  try {
    const row = await svc.remove(req.params.id);
    if (!row) return res.status(404).json({ error: 'Cliente no encontrado' });
    res.json({ message: 'Cliente eliminado', id_cliente: row.id_cliente });
  } catch (e) { next(e); }
}

module.exports = { getAll, getById, create, update, remove };
