const svc = require('../services/sales.service');

async function createSale(req, res, next) {
  try {
    const { id_cliente, id_empleado, metodo_pago, items } = req.body;
    if (!id_cliente || !id_empleado || !metodo_pago || !items?.length)
      return res.status(400).json({ error: 'Datos de venta incompletos' });
    const sale = await svc.createSale({ id_cliente, id_empleado, metodo_pago, items });
    res.status(201).json({ message: 'Venta registrada exitosamente', sale });
  } catch (e) { next(e); }
}

async function getRecent(req, res, next) {
  try { res.json(await svc.getRecent()); } catch (e) { next(e); }
}

module.exports = { createSale, getRecent };
