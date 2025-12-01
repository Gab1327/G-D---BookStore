const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  criarPost,
  listarPosts,
  buscarPost,
  meusPosts,
  deletarPost,
} = require('../controllers/postsController');

// GET /api/posts - Listar posts (público)
router.get('/', listarPosts);

// GET /api/posts/:id - Buscar post (público)
router.get('/:id', buscarPost);

// GET /api/posts/meus/todos - Meus posts (autenticado)
router.get('/meus/todos', authMiddleware, meusPosts);

// POST /api/posts - Criar post (autenticado)
router.post('/', authMiddleware, criarPost);

// DELETE /api/posts/:id - Deletar post (autenticado)
router.delete('/:id', authMiddleware, deletarPost);

module.exports = router;