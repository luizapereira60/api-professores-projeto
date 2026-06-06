// Importa o model
const professorModel = require('../models/professorModel');

// Cadastra professor
const criarProfessor = async (req, res) => {

    // Obtém os dados enviados
    const professor = req.body;

    // Salva no banco
    await professorModel.criarProfessor(professor);

    // Retorna resposta
    res.status(201).json({
        mensagem: 'Professor cadastrado com sucesso'
    });
};

// Lista professores
const listarProfessores = async (req, res) => {

    // Busca os professores
    const professores = await professorModel.listarProfessores();

    // Retorna resultado
    res.status(200).json(professores);
};

// Busca professor por id
const buscarProfessorPorId = async (req, res) => {

    // Obtém id da rota
    const { id } = req.params;

    // Busca professor
    const professor = await professorModel.buscarProfessorPorId(id);

    // Retorna professor
    res.status(200).json(professor);
};

// Atualiza professor
const atualizarProfessor = async (req, res) => {

    // Obtém id
    const { id } = req.params;

    // Obtém dados
    const professor = req.body;

    // Atualiza professor
    await professorModel.atualizarProfessor(id, professor);

    // Retorna resposta
    res.status(200).json({
        mensagem: 'Professor atualizado com sucesso'
    });
};

// Remove professor
const deletarProfessor = async (req, res) => {

    // Obtém id
    const { id } = req.params;

    // Exclui professor
    await professorModel.deletarProfessor(id);

    // Retorna resposta
    res.status(200).json({
        mensagem: 'Professor removido com sucesso'
    });
};

// Exporta funções
module.exports = {
    criarProfessor,
    listarProfessores,
    buscarProfessorPorId,
    atualizarProfessor,
    deletarProfessor
};