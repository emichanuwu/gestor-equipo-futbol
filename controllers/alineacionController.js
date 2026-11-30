const db = require('../config/db');

// para cunsultar la alineación en cancha, banca, formaciones y DT
const verAlineacion = async (req, res) => {
    try {
        // me saco la riata en la cancha
        const [titularesCancha] = await db.query(`
            SELECT a.id, a.slot_cancha, a.jugador_id, a.formacion_id,
                   j.nombre AS jugador_nombre, j.dorsal, j.posicion,
                   f.esquema
            FROM alineacion a
            INNER JOIN jugadores j ON a.jugador_id = j.id
            INNER JOIN formaciones f ON a.formacion_id = f.id
            ORDER BY a.id ASC
        `);

        // sacamos todos los jugadores
        const [todosJugadores] = await db.query('SELECT * FROM jugadores ORDER BY dorsal ASC');

        // los que están en banca o lesionados pa mostrar
        const [suplentes] = await db.query("SELECT * FROM jugadores WHERE estado != 'Titular' ORDER BY dorsal ASC");

        // sacamos las formaciones y el cuerpo técnico 
        const [formaciones] = await db.query('SELECT * FROM formaciones');
        const [cuerpoTecnico] = await db.query('SELECT * FROM cuerpo_tecnico');

        res.render('alineacion', {
            titularesCancha,
            todosJugadores,
            suplentes,
            formaciones,
            cuerpoTecnico
        });
    } catch (error) {
        console.error('Error al cargar la alineación:', error);
        res.status(500).send('Hubo un problema al cargar la cancha');
    }
};

// pa meter a un jugador a una posición en la cancha
const agregarALaCancha = async (req, res) => {
    const { slot_cancha, jugador_id, formacion_id } = req.body;
    try {
        await db.query(
            'INSERT INTO alineacion (slot_cancha, jugador_id, formacion_id) VALUES (?, ?, ?)',
            [slot_cancha, jugador_id, formacion_id]
        );
        // al actualizar la cancha ese nuevo jugador es titular
        await db.query("UPDATE jugadores SET estado = 'Titular' WHERE id = ?", [jugador_id]);

        res.redirect('/alineacion');
    } catch (error) {
        console.error('Error al meter jugador a cancha:', error);
        res.status(500).send('No se pudo agregar a la alineación');
    }
};

//  cambiar el puesto, jugador o formación de un lugar en cancha
const editarEnCancha = async (req, res) => {
    const { id } = req.params;
    const { slot_cancha, jugador_id, formacion_id } = req.body;
    try {
        await db.query(
            'UPDATE alineacion SET slot_cancha = ?, jugador_id = ?, formacion_id = ? WHERE id = ?',
            [slot_cancha, jugador_id, formacion_id, id]
        );
        res.redirect('/alineacion');
    } catch (error) {
        console.error('Error al modificar posición:', error);
        res.status(500).send('No se pudo actualizar la alineación');
    }
};

// eliminar aa un jugador de la alineación y mandarlo pa la banca
const quitarDeCancha = async (req, res) => {
    const { id } = req.params;
    try {
        // Primero vemos qué jugador era para regresarlo a Banca
        const [registro] = await db.query('SELECT jugador_id FROM alineacion WHERE id = ?', [id]);
        if (registro.length > 0) {
            await db.query("UPDATE jugadores SET estado = 'Banca' WHERE id = ?", [registro[0].jugador_id]);
        }

        await db.query('DELETE FROM alineacion WHERE id = ?', [id]);
        res.redirect('/alineacion');
    } catch (error) {
        console.error('Error al quitar de la cancha:', error);
        //por si el juagador quiere seguir juagando ajajaj
        res.status(500).send('No se pudo quitar al jugador');
    }
};

module.exports = {
    verAlineacion,
    agregarALaCancha,
    editarEnCancha,
    quitarDeCancha
};