const mysql = require('mysql2/promise');
require('dotenv').config();

// Armamos el pool de conexiones para no abrir y cerrar la BD en cada consulta
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 4000,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    // pa conectarnos seguros a TiDB Cloud
    ssl: {
        minVersion: 'TLSv1.2',
        rejectUnauthorized: true
    }
});

// grobamos rápido si sí conectó bien al arrancar
pool.getConnection()
    .then(conn => {
        console.log('Ya quedó conectada la base de datos de TiDB Cloud');
        conn.release();
    })
    .catch(err => {
        console.error('Error al conectar con la BD:', err.message);
    });

module.exports = pool;