const pool = require('../db/pool');
const SQL  = require('../sql/categories.sql');

async function getAll() { return (await pool.query(SQL.findAll)).rows; }

module.exports = { getAll };
