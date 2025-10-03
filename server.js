const express = require('express');
const pool = require('./config/database');
const usersRouter = require('./routes/users');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Rutas
app.use('/users', usersRouter);

app.get('/', (req, res) => {
  res.send('API NodeJS CRUD corriendo 🚀. Usá /users para ver los usuarios.');
});


// Probar conexión a la DB
(async () => {
  try {
    await pool.query('SELECT 1');
    console.log('Conexión a DB establecida ✅');
  } catch (err) {
    console.error('Error de conexión a DB:', err);
  }
})();

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
