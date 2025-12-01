const pool = require('../config/database');

// Dashboard - Estatísticas gerais
const dashboard = async (req, res) => {
  try {
    const [totalUsuarios, totalLivros, totalPosts, totalAvaliacoes] = await Promise.all([
      pool.query('SELECT COUNT(*) FROM usuarios'),
      pool.query('SELECT COUNT(*) FROM livros'),
      pool.query('SELECT COUNT(*) FROM posts'),
      pool.query('SELECT COUNT(*) FROM avaliacoes')
    ]);

    res.json({
      totalUsuarios: parseInt(totalUsuarios.rows[0].count),
      totalLivros: parseInt(totalLivros.rows[0].count),
      totalPosts: parseInt(totalPosts.rows[0].count),
      totalAvaliacoes: parseInt(totalAvaliacoes.rows[0].count)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao buscar estatísticas.' });
  }
};

// Listar todos os usuários
const listarUsuarios = async (req, res) => {
  try {
    const resultado = await pool.query(
      'SELECT id, nome, email, role, criado_em FROM usuarios ORDER BY criado_em DESC'
    );
    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao listar usuários.' });
  }
};

// Deletar usuário
const deletarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const admin_id = req.userId;

    // Não pode deletar a si mesmo
    if (parseInt(id) === admin_id) {
      return res.status(400).json({ error: 'Você não pode deletar sua própria conta.' });
    }

    await pool.query('DELETE FROM usuarios WHERE id = $1', [id]);
    res.json({ message: 'Usuário deletado com sucesso.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao deletar usuário.' });
  }
};

// Deletar livro 
const deletarLivroAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM livros WHERE id = $1', [id]);
    res.json({ message: 'Livro deletado com sucesso.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao deletar livro.' });
  }
};

// Deletar post 
const deletarPostAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM posts WHERE id = $1', [id]);
    res.json({ message: 'Post deletado com sucesso.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao deletar post.' });
  }
};

// Promover usuário a admin
const promoverAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('UPDATE usuarios SET role = $1 WHERE id = $2', ['admin', id]);
    res.json({ message: 'Usuário promovido a administrador.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao promover usuário.' });
  }
};

// Remover admin
const removerAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const admin_id = req.userId;

    // Não pode remover a si mesmo
    if (parseInt(id) === admin_id) {
      return res.status(400).json({ error: 'Você não pode remover seu próprio cargo.' });
    }

    await pool.query('UPDATE usuarios SET role = $1 WHERE id = $2', ['user', id]);
    res.json({ message: 'Cargo de administrador removido.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao remover admin.' });
  }
};

module.exports = {
  dashboard,
  listarUsuarios,
  deletarUsuario,
  deletarLivroAdmin,
  deletarPostAdmin,
  promoverAdmin,
  removerAdmin
};