const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  criarComentario,
  listarComentarios,
  deletarComentario,
} = require('../controllers/comentariosController');

// GET /api/comentarios/post/:post_id - Listar comentários (público)
router.get('/post/:post_id', listarComentarios);

// POST /api/comentarios - Criar comentário (autenticado)
router.post('/', authMiddleware, criarComentario);

// DELETE /api/comentarios/:id - Deletar comentário (autenticado)
router.delete('/:id', authMiddleware, deletarComentario);

module.exports = router;