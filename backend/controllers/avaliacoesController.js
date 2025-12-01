const pool = require('../config/database');

// Criar ou atualizar avaliação
const avaliarLivro = async (req, res) => {
  try {
    const { livro_id, nota, comentario } = req.body;
    const usuario_id = req.userId;

    // Verificar se livro existe
    const livro = await pool.query('SELECT * FROM livros WHERE id = $1', [livro_id]);
    if (livro.rows.length === 0) {
      return res.status(404).json({ error: 'Livro não encontrado.' });
    }

    // Verificar se já avaliou
    const jaAvaliou = await pool.query(
      'SELECT * FROM avaliacoes WHERE usuario_id = $1 AND livro_id = $2',
      [usuario_id, livro_id]
    );

    if (jaAvaliou.rows.length > 0) {
      // Atualizar avaliação
      const resultado = await pool.query(
        'UPDATE avaliacoes SET nota = $1, comentario = $2 WHERE usuario_id = $3 AND livro_id = $4 RETURNING *',
        [nota, comentario, usuario_id, livro_id]
      );
      return res.json(resultado.rows[0]);
    }

    // Criar nova avaliação
    const resultado = await pool.query(
      'INSERT INTO avaliacoes (usuario_id, livro_id, nota, comentario) VALUES ($1, $2, $3, $4) RETURNING *',
      [usuario_id, livro_id, nota, comentario]
    );

    res.status(201).json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao avaliar livro.' });
  }
};

// Listar avaliações de um livro
const listarAvaliacoes = async (req, res) => {
  try {
    const { livro_id } = req.params;

    const resultado = await pool.query(
      `SELECT a.*, u.nome as usuario_nome, u.foto_perfil
       FROM avaliacoes a
       JOIN usuarios u ON a.usuario_id = u.id
       WHERE a.livro_id = $1
       ORDER BY a.criado_em DESC`,
      [livro_id]
    );

    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao listar avaliações.' });
  }
};

// Média de avaliações do livro
const mediaAvaliacoes = async (req, res) => {
  try {
    const { livro_id } = req.params;

    const resultado = await pool.query(
      'SELECT AVG(nota) as media, COUNT(*) as total FROM avaliacoes WHERE livro_id = $1',
      [livro_id]
    );

    res.json({
      media: parseFloat(resultado.rows[0].media) || 0,
      total: parseInt(resultado.rows[0].total) || 0,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao calcular média.' });
  }
};

// Deletar avaliação
const deletarAvaliacao = async (req, res) => {
  try {
    const { livro_id } = req.params;
    const usuario_id = req.userId;

    const resultado = await pool.query(
      'DELETE FROM avaliacoes WHERE usuario_id = $1 AND livro_id = $2 RETURNING *',
      [usuario_id, livro_id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ error: 'Avaliação não encontrada.' });
    }

    res.json({ message: 'Avaliação deletada com sucesso.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao deletar avaliação.' });
  }
};

module.exports = {
  avaliarLivro,
  listarAvaliacoes,
  mediaAvaliacoes,
  deletarAvaliacao,
};