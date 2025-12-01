const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  avaliarLivro,
  listarAvaliacoes,
  mediaAvaliacoes,
  deletarAvaliacao,
} = require('../controllers/avaliacoesController');

// GET /api/avaliacoes/livro/:livro_id - Listar avaliações (público)
router.get('/livro/:livro_id', listarAvaliacoes);

// GET /api/avaliacoes/livro/:livro_id/media - Média (público)
router.get('/livro/:livro_id/media', mediaAvaliacoes);

// POST /api/avaliacoes - Criar/atualizar avaliação (autenticado)
router.post('/', authMiddleware, avaliarLivro);

// DELETE /api/avaliacoes/:livro_id - Deletar avaliação (autenticado)
router.delete('/:livro_id', authMiddleware, deletarAvaliacao);

module.exports = router;