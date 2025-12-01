const pool = require('../config/database');

// Curtir ou descurtir post
const toggleCurtida = async (req, res) => {
  try {
    const { post_id } = req.body;
    const usuario_id = req.userId;

    // Verificar se já curtiu
    const jaCurtiu = await pool.query(
      'SELECT * FROM curtidas WHERE post_id = $1 AND usuario_id = $2',
      [post_id, usuario_id]
    );

    if (jaCurtiu.rows.length > 0) {
      // Descurtir
      await pool.query(
        'DELETE FROM curtidas WHERE post_id = $1 AND usuario_id = $2',
        [post_id, usuario_id]
      );
      return res.json({ message: 'Curtida removida.', curtido: false });
    }

    // Curtir
    await pool.query(
      'INSERT INTO curtidas (post_id, usuario_id) VALUES ($1, $2)',
      [post_id, usuario_id]
    );

    res.json({ message: 'Post curtido.', curtido: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao curtir post.' });
  }
};

// Verificar se usuário curtiu o post
const verificarCurtida = async (req, res) => {
  try {
    const { post_id } = req.params;
    const usuario_id = req.userId;

    const resultado = await pool.query(
      'SELECT * FROM curtidas WHERE post_id = $1 AND usuario_id = $2',
      [post_id, usuario_id]
    );

    res.json({ curtido: resultado.rows.length > 0 });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao verificar curtida.' });
  }
};

module.exports = {
  toggleCurtida,
  verificarCurtida,
};