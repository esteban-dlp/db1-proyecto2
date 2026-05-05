const authService = require('../services/auth.service');

async function login(req, res, next) {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ error: 'username y password requeridos' });
    const result = await authService.login(username, password);
    res.json(result);
  } catch (err) { next(err); }
}

function logout(_req, res) {
  res.json({ message: 'Sesión cerrada correctamente' });
}

module.exports = { login, logout };
