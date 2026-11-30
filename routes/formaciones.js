const express = require('express');
const router = express.Router();

// Ruta temporal para formaciones
router.get('/', (req, res) => {
    res.render('formaciones');
});

module.exports = router;