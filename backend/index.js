const express = require('express');
const sequelize = require('./database/db')
const cors = require('cors');
const LivroControllers = require('./controllers/LivroController');
const Livro = require('./model/Livro');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

app.use('/livros', LivroControllers);

async function startServer(){
    try{
        await sequelize.authenticate();
        console.log('Conexão com MySQL estabelecida.');
        
        await sequelize.sync();

        app.listen(PORT, () =>{
            console.log(`Servidor rodando na porta ${PORT}`);
        });
    } catch (error) {
        console.log('Erro ao iniciar o servidor:', error);
    }
    }
startServer();