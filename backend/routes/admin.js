const express = require('express');
const pool = require('../config/db');
const { verificarToken, esAdmin } = require('../middleware/auth');
const router = express.Router();

router.get('/productos', verificarToken, esAdmin, async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT p.*, c.nombre AS categoria
      FROM productos p
      JOIN categorias c ON p.categoria_id = c.id
      ORDER BY p.id
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/productos', verificarToken, esAdmin, async (req, res) => {
  try {
    const { nombre, precio, stock, img, categoria } = req.body;
    const [cat] = await pool.query('SELECT id FROM categorias WHERE nombre = ?', [categoria]);
    if (cat.length === 0) {
      return res.status(400).json({ error: 'Categoría no válida' });
    }
    const [result] = await pool.query(
      'INSERT INTO productos (nombre, precio, stock, img, categoria_id) VALUES (?, ?, ?, ?, ?)',
      [nombre, precio, stock, img, cat[0].id]
    );
    res.status(201).json({ id: result.insertId, nombre, precio, stock, img, categoria });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/productos/:id', verificarToken, esAdmin, async (req, res) => {
  try {
    const { nombre, precio, stock, img, categoria } = req.body;
    let categoriaId = null;
    if (categoria) {
      const [cat] = await pool.query('SELECT id FROM categorias WHERE nombre = ?', [categoria]);
      if (cat.length === 0) return res.status(400).json({ error: 'Categoría no válida' });
      categoriaId = cat[0].id;
    }
    await pool.query(
      'UPDATE productos SET nombre=COALESCE(?,nombre), precio=COALESCE(?,precio), stock=COALESCE(?,stock), img=COALESCE(?,img), categoria_id=COALESCE(?,categoria_id) WHERE id=?',
      [nombre, precio, stock, img, categoriaId, req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/productos/:id', verificarToken, esAdmin, async (req, res) => {
  try {
    await pool.query('DELETE FROM productos WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/usuarios', verificarToken, esAdmin, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, nombre, email, rol, fecha_registro FROM usuarios');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/pedidos', verificarToken, esAdmin, async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT o.id, o.total, o.fecha,
        GROUP_CONCAT(CONCAT(p.nombre, ' x', od.cantidad) SEPARATOR ', ') AS productos
      FROM ordenes o
      JOIN orden_detalle od ON o.id = od.orden_id
      JOIN productos p ON od.producto_id = p.id
      GROUP BY o.id
      ORDER BY o.fecha DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
