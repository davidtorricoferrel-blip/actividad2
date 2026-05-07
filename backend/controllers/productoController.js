const pool = require('../config/db');

exports.getAll = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT p.*, c.nombre AS categoria
      FROM productos p
      JOIN categorias c ON p.categoria_id = c.id
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByCategoria = async (req, res) => {
  try {
    const { categoria } = req.params;
    const [rows] = await pool.query(`
      SELECT p.*, c.nombre AS categoria
      FROM productos p
      JOIN categorias c ON p.categoria_id = c.id
      WHERE c.nombre = ?
    `, [categoria]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCategorias = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM categorias');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.comprar = async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const { items } = req.body;
    await connection.beginTransaction();

    let total = 0;
    for (const item of items) {
      const [rows] = await connection.query(
        'SELECT precio, stock FROM productos WHERE id = ? FOR UPDATE',
        [item.id]
      );
      if (rows.length === 0) {
        throw new Error(`Producto ${item.id} no encontrado`);
      }
      if (rows[0].stock < item.cantidad) {
        throw new Error(`Stock insuficiente para producto ${item.id}`);
      }
      total += rows[0].precio * item.cantidad;
    }

    const [orden] = await connection.query('INSERT INTO ordenes (total) VALUES (?)', [total]);

    for (const item of items) {
      const [prod] = await connection.query('SELECT precio FROM productos WHERE id = ?', [item.id]);
      await connection.query(
        'INSERT INTO orden_detalle (orden_id, producto_id, cantidad, precio) VALUES (?, ?, ?, ?)',
        [orden.insertId, item.id, item.cantidad, prod[0].precio]
      );
      await connection.query(
        'UPDATE productos SET stock = stock - ? WHERE id = ?',
        [item.cantidad, item.id]
      );
    }

    await connection.commit();
    res.json({ success: true, ordenId: orden.insertId, total });
  } catch (err) {
    await connection.rollback();
    res.status(400).json({ error: err.message });
  } finally {
    connection.release();
  }
};
