const express = require('express');
const router = express.Router();
const alineacionController = require('../controllers/alineacionController');

// Rutas para ver y mover jugadores en la cancha
router.get('/', alineacionController.verAlineacion);
router.post('/agregar', alineacionController.agregarALaCancha);
router.post('/editar/:id', alineacionController.editarEnCancha);
router.post('/eliminar/:id', alineacionController.quitarDeCancha);

// Si falta esta línea o está mal escrita, Express truena con ese error
module.exports = router;