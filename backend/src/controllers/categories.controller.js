const svc = require('../services/categories.service');

async function getAll(req, res, next) {
  try { res.json(await svc.getAll()); } catch (e) { next(e); }
}

module.exports = { getAll };
