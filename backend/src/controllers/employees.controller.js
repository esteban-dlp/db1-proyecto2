const svc = require('../services/employees.service');

async function getAll(req, res, next) {
  try { res.json(await svc.getAll()); } catch (e) { next(e); }
}

module.exports = { getAll };
