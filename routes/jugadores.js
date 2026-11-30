const express = require('express');
const router = express.Router();

// ruta temporal para que no me truene el server pibes y miientras se escribe el codigo aquie le toco
router.get('/', (req, res) => {
    res.render('jugadores');
});

// esto es clave, sin esto Express marca error
module.exports = router;