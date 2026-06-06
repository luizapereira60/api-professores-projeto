// Importa o mysql2 com suporte a promises
const mysql = require('mysql2/promise');

// Cria a conexão com o banco
const conexao = mysql.createPool({

    // Endereço do banco
    host: 'localhost',

    // Usuário do MySQL
    user: 'root',

    // Senha do MySQL
    password: '566359',

    // Nome do banco
    database: 'escola'

});

// Exporta a conexão
module.exports = conexao;