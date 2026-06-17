const express = require('express');
const {
    listarConsultas,
    agregarConsulta,
    editarConsulta,
    eliminarConsulta
} = require('../controllers/consultaController');
const router = express.Router();

router.get('/', listarConsultas);
router.post('/', agregarConsulta);
router.put('/:id', editarConsulta);
router.delete('/:id', eliminarConsulta);

module.exports = router;