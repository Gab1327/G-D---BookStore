const pool = require('../config/database');

// Adicionar livro à estante
const adicionarLivro = async (req, res) => {
  try {
    const { livro_id, status } = req.body;
    const usuario_id = req.userId;

    // Verificar se livro existe
    const livro = await pool.query('SELECT * FROM livros WHERE id = $1', [livro_id]);
    if (livro.rows.length === 0) {
      return res.status(404).json({ error: 'Livro não encontrado.' });
    }

    // Verificar se já está na estante
    const jaExiste = await pool.query(
      'SELECT * FROM estantes WHERE usuario_id = $1 AND livro_id = $2',
      [usuario_id, livro_id]
    );

    if (jaExiste.rows.length > 0) {
      // Atualizar status
      const resultado = await pool.query(
        'UPDATE estantes SET status = $1 WHERE usuario_id = $2 AND livro_id = $3 RETURNING *',
        [status, usuario_id, livro_id]
      );
      return res.json(resultado.rows[0]);
    }

    // Inserir novo
    const resultado = await pool.query(
      'INSERT INTO estantes (usuario_id, livro_id, status) VALUES ($1, $2, $3) RETURNING *',
      [usuario_id, livro_id, status]
    );

    res.status(201).json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao adicionar livro à estante.' });
  }
};

// Listar livros da estante do usuário
const minhaEstante = async (req, res) => {
  try {
    const usuario_id = req.userId;
    const { status } = req.query;

    let query = `
      SELECT e.*, l.titulo, l.autor, l.capa, l.categoria
      FROM estantes e
      JOIN livros l ON e.livro_id = l.id
      WHERE e.usuario_id = $1
    `;
    let params = [usuario_id];

    if (status) {
      query += ' AND e.status = $2';
      params.push(status);
    }

    query += ' ORDER BY e.criado_em DESC';

    const resultado = await pool.query(query, params);
    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao buscar estante.' });
  }
};

// Remover livro da estante
const removerLivro = async (req, res) => {
  try {
    const { livro_id } = req.params;
    const usuario_id = req.userId;

    const resultado = await pool.query(
      'DELETE FROM estantes WHERE usuario_id = $1 AND livro_id = $2 RETURNING *',
      [usuario_id, livro_id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ error: 'Livro não encontrado na estante.' });
    }

    res.json({ message: 'Livro removido da estante.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao remover livro da estante.' });
  }
};

module.exports = {
  adicionarLivro,
  minhaEstante,
  removerLivro,
};