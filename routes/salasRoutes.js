const express = require('express');
const router = express.Router();
const salasController = require('../controllers/salasController');

router.get('/', salasController.getAllSalasDeAula);
router.get('/:id', salasController.getSalasDeAulaByID);
router.post('/', salasController.insertSalasDeAula);
router.put('/:id', salasController.updateSalasDeAula);
router.delete('/:id', salasController.deleteSalasDeAula);

module.exports = router;
