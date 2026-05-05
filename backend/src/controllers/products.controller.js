const svc = require('../services/products.service');

async function getAll(req, res, next) {
  try { res.json(await svc.getAll()); } catch (e) { next(e); }
}

async function getById(req, res, next) {
  try {
    const row = await svc.getById(req.params.id);
    if (!row) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(row);
  } catch (e) { next(e); }
}

async function create(req, res, next) {
  try {
    const { nombre, descripcion, precio_venta, stock_actual, stock_minimo, id_categoria } = req.body;
    const row = await svc.create([nombre, descripcion, precio_venta, stock_actual, stock_minimo, id_categoria]);
    res.status(201).json(row);
  } catch (e) { next(e); }
}

async function update(req, res, next) {
  try {
    const { nombre, descripcion, precio_venta, stock_actual, stock_minimo, id_categoria } = req.body;
    const row = await svc.update(req.params.id, [nombre, descripcion, precio_venta, stock_actual, stock_minimo, id_categoria]);
    if (!row) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(row);
  } catch (e) { next(e); }
}

async function remove(req, res, next) {
  try {
    const row = await svc.remove(req.params.id);
    if (!row) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json({ message: 'Producto eliminado', id_producto: row.id_producto });
  } catch (e) { next(e); }
}

module.exports = { getAll, getById, create, update, remove };
