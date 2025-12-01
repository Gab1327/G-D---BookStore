const pool = require('../config/database');

// Criar post
const criarPost = async (req, res) => {
  try {
    const { conteudo, livro_id } = req.body;
    const usuario_id = req.userId;

    const resultado = await pool.query(
      'INSERT INTO posts (usuario_id, livro_id, conteudo) VALUES ($1, $2, $3) RETURNING *',
      [usuario_id, livro_id, conteudo]
    );

    res.status(201).json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao criar post.' });
  }
};

// Listar posts (feed)
const listarPosts = async (req, res) => {
  try {
    const resultado = await pool.query(
      `SELECT 
        p.*,
        u.nome as usuario_nome,
        u.foto_perfil as usuario_foto,
        l.titulo as livro_titulo,
        l.autor as livro_autor,
        l.capa as livro_capa,
        (SELECT COUNT(*) FROM curtidas WHERE post_id = p.id) as total_curtidas,
        (SELECT COUNT(*) FROM comentarios WHERE post_id = p.id) as total_comentarios
       FROM posts p
       JOIN usuarios u ON p.usuario_id = u.id
       LEFT JOIN livros l ON p.livro_id = l.id
       ORDER BY p.criado_em DESC
       LIMIT 50`
    );

    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao listar posts.' });
  }
};

// Buscar post por ID
const buscarPost = async (req, res) => {
  try {
    const { id } = req.params;

    const resultado = await pool.query(
      `SELECT 
        p.*,
        u.nome as usuario_nome,
        u.foto_perfil as usuario_foto,
        l.titulo as livro_titulo,
        l.autor as livro_autor,
        l.capa as livro_capa,
        (SELECT COUNT(*) FROM curtidas WHERE post_id = p.id) as total_curtidas,
        (SELECT COUNT(*) FROM comentarios WHERE post_id = p.id) as total_comentarios
       FROM posts p
       JOIN usuarios u ON p.usuario_id = u.id
       LEFT JOIN livros l ON p.livro_id = l.id
       WHERE p.id = $1`,
      [id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ error: 'Post não encontrado.' });
    }

    res.json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao buscar post.' });
  }
};

// Meus posts
const meusPosts = async (req, res) => {
  try {
    const usuario_id = req.userId;

    const resultado = await pool.query(
      `SELECT 
        p.*,
        l.titulo as livro_titulo,
        l.autor as livro_autor,
        l.capa as livro_capa,
        (SELECT COUNT(*) FROM curtidas WHERE post_id = p.id) as total_curtidas,
        (SELECT COUNT(*) FROM comentarios WHERE post_id = p.id) as total_comentarios
       FROM posts p
       LEFT JOIN livros l ON p.livro_id = l.id
       WHERE p.usuario_id = $1
       ORDER BY p.criado_em DESC`,
      [usuario_id]
    );

    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao buscar posts.' });
  }
};

// Deletar post
const deletarPost = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario_id = req.userId;

    const resultado = await pool.query(
      'DELETE FROM posts WHERE id = $1 AND usuario_id = $2 RETURNING *',
      [id, usuario_id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ error: 'Post não encontrado.' });
    }

    res.json({ message: 'Post deletado com sucesso.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao deletar post.' });
  }
};

module.exports = {
  criarPost,
  listarPosts,
  buscarPost,
  meusPosts,
  deletarPost,
};