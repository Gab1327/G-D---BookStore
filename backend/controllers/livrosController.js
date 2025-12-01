const pool = require('../config/database');

// Listar todos os livros
const listarLivros = async (req, res) => {
  try {
    const { busca, categoria } = req.query;
    let query = 'SELECT livros.*, usuarios.nome as usuario_nome FROM livros LEFT JOIN usuarios ON livros.usuario_id = usuarios.id';
    let params = [];

    if (busca) {
      query += ' WHERE titulo ILIKE $1 OR autor ILIKE $1';
      params.push(`%${busca}%`);
    }

    if (categoria && !busca) {
      query += ' WHERE categoria = $1';
      params.push(categoria);
    } else if (categoria && busca) {
      query += ' AND categoria = $2';
      params.push(categoria);
    }

    query += ' ORDER BY criado_em DESC';

    const resultado = await pool.query(query, params);
    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao listar livros.' });
  }
};

// Buscar livro por ID
const buscarLivro = async (req, res) => {
  try {
    const { id } = req.params;
    const resultado = await pool.query(
      'SELECT livros.*, usuarios.nome as usuario_nome FROM livros LEFT JOIN usuarios ON livros.usuario_id = usuarios.id WHERE livros.id = $1',
      [id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ error: 'Livro não encontrado.' });
    }

    res.json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao buscar livro.' });
  }
};

// Cadastrar novo livro
const cadastrarLivro = async (req, res) => {
  try {
    const { titulo, autor, isbn, categoria, descricao, capa, conteudo, ano_publicacao } = req.body;
    const usuario_id = req.userId; // Pega o ID do usuário logado

    const resultado = await pool.query(
      'INSERT INTO livros (titulo, autor, isbn, categoria, descricao, capa, conteudo, ano_publicacao, usuario_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *',
      [titulo, autor, isbn, categoria, descricao, capa, conteudo, ano_publicacao, usuario_id]
    );

    res.status(201).json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao cadastrar livro.' });
  }
};

// Atualizar livro
const atualizarLivro = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, autor, isbn, categoria, descricao, capa, conteudo, ano_publicacao } = req.body;
    const usuario_id = req.userId;

    // Verificar se o livro pertence ao usuário
    const livroExiste = await pool.query('SELECT * FROM livros WHERE id = $1', [id]);
    if (livroExiste.rows.length === 0) {
      return res.status(404).json({ error: 'Livro não encontrado.' });
    }

    if (livroExiste.rows[0].usuario_id !== usuario_id) {
      return res.status(403).json({ error: 'Você não tem permissão para editar este livro.' });
    }

    const resultado = await pool.query(
      'UPDATE livros SET titulo = $1, autor = $2, isbn = $3, categoria = $4, descricao = $5, capa = $6, conteudo = $7, ano_publicacao = $8 WHERE id = $9 RETURNING *',
      [titulo, autor, isbn, categoria, descricao, capa, conteudo, ano_publicacao, id]
    );

    res.json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao atualizar livro.' });
  }
};

// Deletar livro
const deletarLivro = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario_id = req.userId;

    // Verificar se o livro pertence ao usuário
    const livroExiste = await pool.query('SELECT * FROM livros WHERE id = $1', [id]);
    if (livroExiste.rows.length === 0) {
      return res.status(404).json({ error: 'Livro não encontrado.' });
    }

    if (livroExiste.rows[0].usuario_id !== usuario_id) {
      return res.status(403).json({ error: 'Você não tem permissão para deletar este livro.' });
    }

    const resultado = await pool.query('DELETE FROM livros WHERE id = $1 RETURNING *', [id]);

    res.json({ message: 'Livro deletado com sucesso.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao deletar livro.' });
  }
};
// Recomendações personalizadas
const recomendacoes = async (req, res) => {
  try {
    const usuario_id = req.userId;

    // Buscar categorias dos livros que o usuário leu ou está lendo
    const categoriasUsuario = await pool.query(
      `SELECT DISTINCT l.categoria 
       FROM estantes e 
       JOIN livros l ON e.livro_id = l.id 
       WHERE e.usuario_id = $1 AND (e.status = 'lido' OR e.status = 'lendo')
       AND l.categoria IS NOT NULL`,
      [usuario_id]
    );

    if (categoriasUsuario.rows.length === 0) {
      // Se não tem histórico, retornar livros mais populares
      const maisPopulares = await pool.query(
        `SELECT l.*, usuarios.nome as usuario_nome,
         (SELECT AVG(nota) FROM avaliacoes WHERE livro_id = l.id) as media_nota,
         (SELECT COUNT(*) FROM avaliacoes WHERE livro_id = l.id) as total_avaliacoes
         FROM livros l
         LEFT JOIN usuarios ON l.usuario_id = usuarios.id
         ORDER BY total_avaliacoes DESC, media_nota DESC
         LIMIT 10`
      );
      return res.json(maisPopulares.rows);
    }

    // Buscar IDs dos livros que o usuário já tem na estante
    const livrosJaLidos = await pool.query(
      'SELECT livro_id FROM estantes WHERE usuario_id = $1',
      [usuario_id]
    );

    const idsExcluir = livrosJaLidos.rows.map(row => row.livro_id);

    // Buscar livros das mesmas categorias que o usuário não leu
    const categorias = categoriasUsuario.rows.map(row => row.categoria);
    
    let query = `
      SELECT l.*, usuarios.nome as usuario_nome,
      (SELECT AVG(nota) FROM avaliacoes WHERE livro_id = l.id) as media_nota,
      (SELECT COUNT(*) FROM avaliacoes WHERE livro_id = l.id) as total_avaliacoes
      FROM livros l
      LEFT JOIN usuarios ON l.usuario_id = usuarios.id
      WHERE l.categoria = ANY($1)
    `;

    let params = [categorias];

    if (idsExcluir.length > 0) {
      query += ` AND l.id != ALL($2)`;
      params.push(idsExcluir);
    }

    query += ` ORDER BY media_nota DESC NULLS LAST, total_avaliacoes DESC LIMIT 10`;

    const recomendados = await pool.query(query, params);

    res.json(recomendados.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao buscar recomendações.' });
  }
};

module.exports = {
  listarLivros,
  buscarLivro,
  cadastrarLivro,
  atualizarLivro,
  deletarLivro,
  recomendacoes,
};