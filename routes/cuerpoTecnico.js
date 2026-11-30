const express = require('express');
const router = express.Router();

// Ruta temporal para cuerpo técnico
router.get('/', (req, res) => {
    res.render('cuerpoTecnico');
});

module.exports = router;