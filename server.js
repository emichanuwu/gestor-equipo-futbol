const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// chonfiguramos EJS como motor de vistas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// pa leer los datos que mandan los formularios (POST)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// himportamos las rutas
const alineacionRoutes = require('./routes/alineacion');
const jugadoresRoutes = require('./routes/jugadores');
const cuerpoTecnicoRoutes = require('./routes/cuerpoTecnico');
const formacionesRoutes = require('./routes/formaciones');

// la pantalla principal va directo a mi módulo de alineación y cancha
app.get('/', (req, res) => {
    res.redirect('/alineacion');
});

// conectamos cada módulo en su propia ruta
app.use('/alineacion', alineacionRoutes);
app.use('/jugadores', jugadoresRoutes);
app.use('/cuerpo-tecnico', cuerpoTecnicoRoutes);
app.use('/formaciones', formacionesRoutes);

app.listen(PORT, () => {
    console.log(`Servidor jalando en http://localhost:${PORT}`);
});