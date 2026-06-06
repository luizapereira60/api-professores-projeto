// Importa o express
const express = require('express');

// Cria o roteador
const router = express.Router();

// Importa o controller
const professorController = require('../controllers/professorController');

// Rota POST
router.post('/professores', professorController.criarProfessor);

// Rota GET todos
router.get('/professores', professorController.listarProfessores);

// Rota GET por id
router.get('/professores/:id', professorController.buscarProfessorPorId);

// Rota PUT
router.put('/professores/:id', professorController.atualizarProfessor);

// Rota DELETE
router.delete('/professores/:id', professorController.deletarProfessor);

// Exporta o roteador
module.exports = router;