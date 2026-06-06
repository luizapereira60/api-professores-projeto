// Importa a aplicação
const app = require('./src/app');

// Define a porta
const PORT = 3000;

// Inicia o servidor
app.listen(PORT, () => {

    // Exibe mensagem
    console.log(`Servidor rodando na porta ${PORT}`);

});