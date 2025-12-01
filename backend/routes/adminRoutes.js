const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const adminMiddleware = require('../middleware/adminAuth');
const {
  dashboard,
  listarUsuarios,
  deletarUsuario,
  deletarLivroAdmin,
  deletarPostAdmin,
  promoverAdmin,
  removerAdmin
} = require('../controllers/adminController');

// Todas as rotas precisam autenticação E permissão de admin
router.use(authMiddleware);
router.use(adminMiddleware);

// GET /api/admin/dashboard - Estatísticas gerais
router.get('/dashboard', dashboard);

// GET /api/admin/usuarios - Listar todos os usuários
router.get('/usuarios', listarUsuarios);

// DELETE /api/admin/usuarios/:id - Deletar usuário
router.delete('/usuarios/:id', deletarUsuario);

// DELETE /api/admin/livros/:id - Deletar livro
router.delete('/livros/:id', deletarLivroAdmin);

// DELETE /api/admin/posts/:id - Deletar post
router.delete('/posts/:id', deletarPostAdmin);

// PUT /api/admin/usuarios/:id/promover - Promover a admin
router.put('/usuarios/:id/promover', promoverAdmin);

// PUT /api/admin/usuarios/:id/remover-admin - Remover admin
router.put('/usuarios/:id/remover-admin', removerAdmin);

module.exports = router;