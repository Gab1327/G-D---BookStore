const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  adicionarLivro,
  minhaEstante,
  removerLivro,
} = require('../controllers/estantesController');

// Todas as rotas precisam autenticação
router.use(authMiddleware);

// POST /api/estantes - Adicionar livro à estante
router.post('/', adicionarLivro);

// GET /api/estantes - Minha estante
router.get('/', minhaEstante);

// DELETE /api/estantes/:livro_id - Remover livro
router.delete('/:livro_id', removerLivro);

module.exports = router;