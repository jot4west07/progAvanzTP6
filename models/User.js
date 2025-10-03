const pool = require('../config/database');

async function getAll() {
  const res = await pool.query('SELECT id, nombre, apellido, email FROM users ORDER BY id');
  return res.rows;
}

async function getById(id) {
  const res = await pool.query('SELECT id, nombre, apellido, email FROM users WHERE id = $1', [id]);
  return res.rows[0];
}

async function create(user) {
  const res = await pool.query(
    'INSERT INTO users (nombre, apellido, email) VALUES ($1, $2, $3) RETURNING id, nombre, apellido, email',
    [user.nombre, user.apellido, user.email]
  );
  return res.rows[0];
}

async function update(id, user) {
  const res = await pool.query(
    'UPDATE users SET nombre = $1, apellido = $2, email = $3 WHERE id = $4 RETURNING id, nombre, apellido, email',
    [user.nombre, user.apellido, user.email, id]
  );
  return res.rows[0];
}

async function remove(id) {
  await pool.query('DELETE FROM users WHERE id = $1', [id]);
  return;
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};
