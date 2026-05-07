const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/productoController');

router.get('/', ctrl.getAll);
router.get('/categorias', ctrl.getCategorias);
router.get('/:categoria', ctrl.getByCategoria);
router.post('/comprar', ctrl.comprar);

module.exports = router;
