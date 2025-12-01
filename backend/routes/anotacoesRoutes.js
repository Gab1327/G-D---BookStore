const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  criarAnotacao,
  minhasAnotacoes,
  todasMinhasAnotacoes,
  atualizarAnotacao,
  deletarAnotacao,
} = require('../controllers/anotacoesController');

// Todas as rotas precisam autenticação
router.use(authMiddleware);

// POST /api/anotacoes - Criar anotação
router.post('/', criarAnotacao);

// GET /api/anotacoes - Todas minhas anotações
router.get('/', todasMinhasAnotacoes);

// GET /api/anotacoes/livro/:livro_id - Anotações de um livro
router.get('/livro/:livro_id', minhasAnotacoes);

// PUT /api/anotacoes/:id - Atualizar anotação
router.put('/:id', atualizarAnotacao);

// DELETE /api/anotacoes/:id - Deletar anotação
router.delete('/:id', deletarAnotacao);

module.exports = router;