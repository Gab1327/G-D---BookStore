const pool = require('../config/database');

const adminMiddleware = async (req, res, next) => {
  try {
    const usuario_id = req.userId;

    const resultado = await pool.query(
      'SELECT role FROM usuarios WHERE id = $1',
      [usuario_id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ error: 'Usuário não encontrado.' });
    }

    if (resultado.rows[0].role !== 'admin') {
      return res.status(403).json({ error: 'Acesso negado. Apenas administradores.' });
    }

    next();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao verificar permissões.' });
  }
};

module.exports = adminMiddleware;