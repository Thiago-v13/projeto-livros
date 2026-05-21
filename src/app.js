const express = require('express');
const cors = require('cors');
require('dotenv').config();

const livrosRoutes = require('./routes/livros.rotes');
const autenticacaoRoutes = require('./routes/autenticacao.routes')
const errorMiddleware = require('./middlewares/error.middleware');
const usuariosRotes = require('./routes/usuario.rotes')

const app = express();

app.use(cors());
app.use(express.json());

app.use('/livros', livrosRoutes);
app.use('/autenticacao', autenticacaoRoutes);
app.use('/usuarios', usuariosRotes);

app.use(errorMiddleware);

module.exports = app;


