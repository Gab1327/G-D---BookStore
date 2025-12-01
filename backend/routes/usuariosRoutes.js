const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  meuPerfil,
  atualizarPerfil,
  alterarSenha,
  estatisticas,
  seguirUsuario,
  verificarSeguindo,
  seguindo,
  seguidores,
  buscarUsuarios
} = require('../controllers/usuariosController');

// Todas as rotas precisam autenticação
router.use(authMiddleware);

// GET /api/usuarios/perfil - Meu perfil
router.get('/perfil', meuPerfil);

// PUT /api/usuarios/perfil - Atualizar perfil
router.put('/perfil', atualizarPerfil);

// PUT /api/usuarios/senha - Alterar senha
router.put('/senha', alterarSenha);

// GET /api/usuarios/estatisticas - Minhas estatísticas
router.get('/estatisticas', estatisticas);

// POST /api/usuarios/seguir - Seguir/deixar de seguir
router.post('/seguir', seguirUsuario);

// GET /api/usuarios/verificar-seguindo/:usuario_id - Verificar se segue
router.get('/verificar-seguindo/:usuario_id', verificarSeguindo);

// GET /api/usuarios/seguindo - Quem estou seguindo
router.get('/seguindo', seguindo);

// GET /api/usuarios/seguidores - Meus seguidores
router.get('/seguidores', seguidores);

// GET /api/usuarios/buscar - Buscar usuários
router.get('/buscar', buscarUsuarios);

module.exports = router;