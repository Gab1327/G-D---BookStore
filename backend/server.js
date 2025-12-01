const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas
const authRoutes = require('./routes/authRoutes');
const livrosRoutes = require('./routes/livrosRoutes');
const estantesRoutes = require('./routes/estantesRoutes');
const avaliacoesRoutes = require('./routes/avaliacoesRoutes');
const anotacoesRoutes = require('./routes/anotacoesRoutes');
const postsRoutes = require('./routes/postsRoutes');
const comentariosRoutes = require('./routes/comentariosRoutes');
const curtidasRoutes = require('./routes/curtidasRoutes');
const usuariosRoutes = require('./routes/usuariosRoutes');
const adminRoutes = require('./routes/adminRoutes');  // <- ADICIONE

app.use('/api/auth', authRoutes);
app.use('/api/livros', livrosRoutes);
app.use('/api/estantes', estantesRoutes);
app.use('/api/avaliacoes', avaliacoesRoutes);
app.use('/api/anotacoes', anotacoesRoutes);
app.use('/api/posts', postsRoutes);
app.use('/api/comentarios', comentariosRoutes);
app.use('/api/curtidas', curtidasRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/admin', adminRoutes);  // <- ADICIONE

// Rota de teste
app.get('/', (req, res) => {
  res.json({ message: 'API da Biblioteca Online funcionando!' });
});

// Porta
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});