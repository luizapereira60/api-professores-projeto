// Importa a conexão com o banco
const conexao = require('../database/conexao');

// Função para cadastrar professor
const criarProfessor = async (professor) => {

    // Comando SQL
    const sql =
        'INSERT INTO professores(nome, disciplina, email, salario) VALUES (?, ?, ?, ?)';

    // Executa o comando
    const [resultado] = await conexao.execute(sql, [
        professor.nome,
        professor.disciplina,
        professor.email,
        professor.salario
    ]);

    // Retorna resultado
    return resultado;
};

// Função para listar todos os professores
const listarProfessores = async () => {

    // Consulta SQL
    const sql = 'SELECT * FROM professores';

    // Executa consulta
    const [professores] = await conexao.execute(sql);

    // Retorna dados
    return professores;
};

// Função para buscar professor por id
const buscarProfessorPorId = async (id) => {

    // Consulta SQL
    const sql = 'SELECT * FROM professores WHERE id = ?';

    // Executa consulta
    const [professor] = await conexao.execute(sql, [id]);

    // Retorna resultado
    return professor;
};

// Função para atualizar professor
const atualizarProfessor = async (id, professor) => {

    // Consulta SQL
    const sql =
        'UPDATE professores SET nome=?, disciplina=?, email=?, salario=? WHERE id=?';

    // Executa atualização
    const [resultado] = await conexao.execute(sql, [
        professor.nome,
        professor.disciplina,
        professor.email,
        professor.salario,
        id
    ]);

    // Retorna resultado
    return resultado;
};

// Função para deletar professor
const deletarProfessor = async (id) => {

    // Consulta SQL
    const sql = 'DELETE FROM professores WHERE id = ?';

    // Executa remoção
    const [resultado] = await conexao.execute(sql, [id]);

    // Retorna resultado
    return resultado;
};

// Exporta as funções
module.exports = {
    criarProfessor,
    listarProfessores,
    buscarProfessorPorId,
    atualizarProfessor,
    deletarProfessor
};