const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  listarLivros,
  buscarLivro,
  cadastrarLivro,
  atualizarLivro,
  deletarLivro,
  recomendacoes,  // <- ADICIONE
} = require('../controllers/livrosController');

// GET /api/livros - Listar todos (público)
router.get('/', listarLivros);

// GET /api/livros/recomendacoes - Recomendações (autenticado) <- ADICIONE ESTA LINHA
router.get('/recomendacoes', authMiddleware, recomendacoes);

// GET /api/livros/:id - Buscar por ID (público)
router.get('/:id', buscarLivro);

// POST /api/livros - Cadastrar (autenticado)
router.post('/', authMiddleware, cadastrarLivro);

// PUT /api/livros/:id - Atualizar (autenticado)
router.put('/:id', authMiddleware, atualizarLivro);

// DELETE /api/livros/:id - Deletar (autenticado)
router.delete('/:id', authMiddleware, deletarLivro);

module.exports = router;