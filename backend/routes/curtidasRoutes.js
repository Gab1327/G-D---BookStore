const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  toggleCurtida,
  verificarCurtida,
} = require('../controllers/curtidasController');

// Todas as rotas precisam autenticação
router.use(authMiddleware);

// POST /api/curtidas - Curtir/Descurtir
router.post('/', toggleCurtida);

// GET /api/curtidas/:post_id - Verificar se curtiu
router.get('/:post_id', verificarCurtida);

module.exports = router;