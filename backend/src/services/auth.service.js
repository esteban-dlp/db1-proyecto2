const jwt  = require('jsonwebtoken');
const pool = require('../db/pool');
const SQL  = require('../sql/auth.sql');

async function login(username, password) {
  const { rows } = await pool.query(SQL.login, [username, password]);
  if (rows.length === 0) {
    const err = new Error('Usuario o contraseña incorrectos');
    err.status = 401;
    throw err;
  }
  const user  = rows[0];
  const token = jwt.sign(
    { id_usuario: user.id_usuario, username: user.username, rol: user.rol },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );
  return { token, user: { id_usuario: user.id_usuario, username: user.username, rol: user.rol } };
}

module.exports = { login };
