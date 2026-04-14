const express = require('express');
const router = express.Router();
const db = require('../db');

// GET pacientes
router.get('/', async (req, res) => {
  const result = await db.query('SELECT * FROM patients');
  res.json(result.rows);
});

// POST paciente
router.post('/', async (req, res) => {
  const { name, age } = req.body;
  const result = await db.query(
    'INSERT INTO patients(name, age) VALUES($1,$2) RETURNING *',
    [name, age]
  );
  res.json(result.rows[0]);
});

module.exports = router;