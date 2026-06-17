const db = require('../confing/db');
const Consulta = require('../models/Consulta');

function validarCampos(mascota, fecha, motivo) {
    if (!mascota || !fecha || !motivo) {
        return false;
    }
    if (
        mascota.trim() === '' ||
        fecha.trim() === '' ||
        motivo.trim() === ''
    ) {
        return false;
    }
    return true;
}
const listarConsultas = async (req, res) => {
    try {
        const sql = 
            `SELECT
                id,
                mascota,
                DATE_FORMAT(fecha, '%Y-%m-%d') AS fecha,
                motivo
            FROM consultas
            ORDER BY id ASC`;
        const [resultados] = await db.query(sql);
        res.status(200).json(resultados);
    } catch (error) {
        console.log('Error al listar las consultas:', error);
        res.status(500).json({mensaje: 'Error al obtener las consultas'});
    }
};
const agregarConsulta = async (req, res) => {
    try {
        const { mascota, fecha, motivo } = req.body;
        console.log('Datos recibidos:', req.body);
        if (!mascota || !fecha || !motivo) {
            return res.status(400).json({mensaje: 'Debes completar todos los campos'});
        }
        const sql = 
        `INSERT INTO consultas (mascota, fecha, motivo)
            VALUES (?, ?, ?)`;
        const [resultado] = await db.query(sql, [
            mascota.trim(),
            fecha,
            motivo.trim()
        ]);
        res.status(201).json({mensaje: 'Consulta agregada correctamente', id: resultado.insertId});
    } catch (error) {
        console.log('Error completo:', error);
        res.status(500).json({mensaje: error.message});
    }
};
const editarConsulta = async (req, res) => {
    try {
        const id = req.params.id;
        const { mascota, fecha, motivo } = req.body;
        if (!validarCampos(mascota, fecha, motivo)) {
            return res.status(400).json({mensaje: 'Todos los campos son obligatorios'});
        }
        const sql = 
        `UPDATE consultas
            SET mascota = ?, fecha = ?, motivo = ?
            WHERE id = ?`;
        const [resultado] = await db.query(sql, [
            mascota.trim(),
            fecha,
            motivo.trim(),
            id
        ]);
        if (resultado.affectedRows === 0) {
            return res.status(404).json({mensaje: 'La consulta no existe'});
        }
        res.status(200).json({mensaje: 'Consulta editada correctamente'});
    } catch (error) {
        console.log('Error al editar la consulta:', error);
        res.status(500).json({mensaje: 'Error al editar la consulta'});
    }
};
const eliminarConsulta = async (req, res) => {
    try {
        const id = req.params.id;
        const sql = 
        `DELETE FROM consultas
            WHERE id = ?`;
        const [resultado] = await db.query(sql, [id]);
        if (resultado.affectedRows === 0) {
            return res.status(404).json({mensaje: 'La consulta no existe'});
        }
        res.status(200).json({mensaje: 'Consulta eliminada correctamente'});
    } catch (error) {
        console.log('Error al eliminar la consulta:', error);
        res.status(500).json({mensaje: 'Error al eliminar la consulta'});
    }
};
module.exports = {
    listarConsultas,
    agregarConsulta,
    editarConsulta,
    eliminarConsulta
};