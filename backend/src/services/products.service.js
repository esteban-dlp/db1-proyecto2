const pool = require('../db/pool');
const SQL  = require('../sql/products.sql');

async function getAll()                    { return (await pool.query(SQL.findAll)).rows; }
async function getById(id)                 { return (await pool.query(SQL.findById, [id])).rows[0]; }
async function create(data)                { return (await pool.query(SQL.create, data)).rows[0]; }
async function update(id, data)            { return (await pool.query(SQL.update, [...data, id])).rows[0]; }
async function remove(id)                  { return (await pool.query(SQL.remove, [id])).rows[0]; }

module.exports = { getAll, getById, create, update, remove };
