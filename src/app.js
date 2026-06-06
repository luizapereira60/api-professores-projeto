// Importa o express
const express = require('express');

// Cria aplicação
const app = express();

// Habilita JSON
app.use(express.json());

// Importa as rotas
const professorRoutes = require('./routes/professorRoutes');

// Usa as rotas
app.use(professorRoutes);

// Exporta a aplicação
module.exports = app;