const pool = require('../config/database');

// Criar comentário
const criarComentario = async (req, res) => {
  try {
    const { post_id, conteudo } = req.body;
    const usuario_id = req.userId;

    // Verificar se post existe
    const post = await pool.query('SELECT * FROM posts WHERE id = $1', [post_id]);
    if (post.rows.length === 0) {
      return res.status(404).json({ error: 'Post não encontrado.' });
    }

    const resultado = await pool.query(
      'INSERT INTO comentarios (post_id, usuario_id, conteudo) VALUES ($1, $2, $3) RETURNING *',
      [post_id, usuario_id, conteudo]
    );

    res.status(201).json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao criar comentário.' });
  }
};

// Listar comentários de um post
const listarComentarios = async (req, res) => {
  try {
    const { post_id } = req.params;

    const resultado = await pool.query(
      `SELECT 
        c.*,
        u.nome as usuario_nome,
        u.foto_perfil as usuario_foto
       FROM comentarios c
       JOIN usuarios u ON c.usuario_id = u.id
       WHERE c.post_id = $1
       ORDER BY c.criado_em ASC`,
      [post_id]
    );

    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao listar comentários.' });
  }
};

// Deletar comentário
const deletarComentario = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario_id = req.userId;

    const resultado = await pool.query(
      'DELETE FROM comentarios WHERE id = $1 AND usuario_id = $2 RETURNING *',
      [id, usuario_id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ error: 'Comentário não encontrado.' });
    }

    res.json({ message: 'Comentário deletado com sucesso.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao deletar comentário.' });
  }
};

module.exports = {
  criarComentario,
  listarComentarios,
  deletarComentario,
};