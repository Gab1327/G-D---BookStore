const pool = require('../config/database');

// Criar anotação
const criarAnotacao = async (req, res) => {
  try {
    const { livro_id, pagina, texto } = req.body;
    const usuario_id = req.userId;

    // Verificar se livro existe
    const livro = await pool.query('SELECT * FROM livros WHERE id = $1', [livro_id]);
    if (livro.rows.length === 0) {
      return res.status(404).json({ error: 'Livro não encontrado.' });
    }

    const resultado = await pool.query(
      'INSERT INTO anotacoes (usuario_id, livro_id, pagina, texto) VALUES ($1, $2, $3, $4) RETURNING *',
      [usuario_id, livro_id, pagina, texto]
    );

    res.status(201).json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao criar anotação.' });
  }
};

// Listar anotações de um livro do usuário
const minhasAnotacoes = async (req, res) => {
  try {
    const { livro_id } = req.params;
    const usuario_id = req.userId;

    const resultado = await pool.query(
      `SELECT a.*, l.titulo as livro_titulo
       FROM anotacoes a
       JOIN livros l ON a.livro_id = l.id
       WHERE a.usuario_id = $1 AND a.livro_id = $2
       ORDER BY a.pagina, a.criado_em DESC`,
      [usuario_id, livro_id]
    );

    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao listar anotações.' });
  }
};

// Listar todas as anotações do usuário
const todasMinhasAnotacoes = async (req, res) => {
  try {
    const usuario_id = req.userId;

    const resultado = await pool.query(
      `SELECT a.*, l.titulo as livro_titulo, l.autor as livro_autor
       FROM anotacoes a
       JOIN livros l ON a.livro_id = l.id
       WHERE a.usuario_id = $1
       ORDER BY a.criado_em DESC`,
      [usuario_id]
    );

    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao listar anotações.' });
  }
};

// Atualizar anotação
const atualizarAnotacao = async (req, res) => {
  try {
    const { id } = req.params;
    const { texto, pagina } = req.body;
    const usuario_id = req.userId;

    const resultado = await pool.query(
      'UPDATE anotacoes SET texto = $1, pagina = $2 WHERE id = $3 AND usuario_id = $4 RETURNING *',
      [texto, pagina, id, usuario_id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ error: 'Anotação não encontrada.' });
    }

    res.json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao atualizar anotação.' });
  }
};

// Deletar anotação
const deletarAnotacao = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario_id = req.userId;

    const resultado = await pool.query(
      'DELETE FROM anotacoes WHERE id = $1 AND usuario_id = $2 RETURNING *',
      [id, usuario_id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ error: 'Anotação não encontrada.' });
    }

    res.json({ message: 'Anotação deletada com sucesso.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao deletar anotação.' });
  }
};

module.exports = {
  criarAnotacao,
  minhasAnotacoes,
  todasMinhasAnotacoes,
  atualizarAnotacao,
  deletarAnotacao,
};