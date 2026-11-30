const express = require('express');
const router = express.Router();

// Ruta temporal para no tronar el servidor mientras entra la parte de jugadores
router.get('/', (req, res) => {
    res.render('jugadores');
});

// Esto es clave, sin esto Express marca error
module.exports = router;