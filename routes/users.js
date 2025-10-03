const express = require('express');
const router = express.Router();
const User = require('../models/User');

// GET /users
router.get('/', async (req, res) => {
  try {
    const users = await User.getAll();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /users/:id
router.get('/:id', async (req, res) => {
  try {
    const user = await User.getById(req.params.id);
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /users
router.post('/', async (req, res) => {
  try {
    const { nombre, apellido, email } = req.body;
    if (!nombre || !apellido || !email) {
      return res.status(400).json({ error: 'Faltan datos requeridos' });
    }
    const newUser = await User.create({ nombre, apellido, email });
    res.status(201).json(newUser);
  } catch (error) {
    // handle unique constraint violation
    if (error.code === '23505') {
      return res.status(400).json({ error: 'Email ya existe' });
    }
    res.status(500).json({ error: error.message });
  }
});

// PUT /users/:id
router.put('/:id', async (req, res) => {
  try {
    const { nombre, apellido, email } = req.body;
    const updated = await User.update(req.params.id, { nombre, apellido, email });
    if (!updated) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(updated);
  } catch (error) {
    if (error.code === '23505') {
      return res.status(400).json({ error: 'Email ya existe' });
    }
    res.status(500).json({ error: error.message });
  }
});

// DELETE /users/:id
router.delete('/:id', async (req, res) => {
  try {
    const user = await User.getById(req.params.id);
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    await User.remove(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
