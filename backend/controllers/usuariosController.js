const pool = require('../config/database');
const bcrypt = require('bcrypt');

// Buscar perfil do usuário
const meuPerfil = async (req, res) => {
  try {
    const usuario_id = req.userId;

    const resultado = await pool.query(
      'SELECT id, nome, email, bio, foto_perfil, criado_em FROM usuarios WHERE id = $1',
      [usuario_id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ error: 'Usuário não encontrado.' });
    }

    res.json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao buscar perfil.' });
  }
};

// Atualizar perfil
const atualizarPerfil = async (req, res) => {
  try {
    const usuario_id = req.userId;
    const { nome, bio, foto_perfil } = req.body;

    const resultado = await pool.query(
      'UPDATE usuarios SET nome = $1, bio = $2, foto_perfil = $3 WHERE id = $4 RETURNING id, nome, email, bio, foto_perfil, criado_em',
      [nome, bio, foto_perfil, usuario_id]
    );

    res.json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao atualizar perfil.' });
  }
};

// Alterar senha
const alterarSenha = async (req, res) => {
  try {
    const usuario_id = req.userId;
    const { senhaAtual, novaSenha } = req.body;

    // Buscar usuário
    const usuario = await pool.query('SELECT * FROM usuarios WHERE id = $1', [usuario_id]);

    if (usuario.rows.length === 0) {
      return res.status(404).json({ error: 'Usuário não encontrado.' });
    }

    // Verificar senha atual
    const senhaCorreta = await bcrypt.compare(senhaAtual, usuario.rows[0].senha);

    if (!senhaCorreta) {
      return res.status(401).json({ error: 'Senha atual incorreta.' });
    }

    // Criptografar nova senha
    const novaSenhaHash = await bcrypt.hash(novaSenha, 10);

    await pool.query('UPDATE usuarios SET senha = $1 WHERE id = $2', [novaSenhaHash, usuario_id]);

    res.json({ message: 'Senha alterada com sucesso.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao alterar senha.' });
  }
};

// Estatísticas do usuário
const estatisticas = async (req, res) => {
  try {
    const usuario_id = req.userId;

    const [livrosLidos, livrosLendo, livrosQueroLer, totalAnotacoes, totalPosts] = await Promise.all([
      pool.query('SELECT COUNT(*) FROM estantes WHERE usuario_id = $1 AND status = $2', [usuario_id, 'lido']),
      pool.query('SELECT COUNT(*) FROM estantes WHERE usuario_id = $1 AND status = $2', [usuario_id, 'lendo']),
      pool.query('SELECT COUNT(*) FROM estantes WHERE usuario_id = $1 AND status = $2', [usuario_id, 'quero_ler']),
      pool.query('SELECT COUNT(*) FROM anotacoes WHERE usuario_id = $1', [usuario_id]),
      pool.query('SELECT COUNT(*) FROM posts WHERE usuario_id = $1', [usuario_id])
    ]);

    res.json({
      livrosLidos: parseInt(livrosLidos.rows[0].count),
      livrosLendo: parseInt(livrosLendo.rows[0].count),
      livrosQueroLer: parseInt(livrosQueroLer.rows[0].count),
      totalAnotacoes: parseInt(totalAnotacoes.rows[0].count),
      totalPosts: parseInt(totalPosts.rows[0].count)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao buscar estatísticas.' });
  }
};
// Seguir usuário
const seguirUsuario = async (req, res) => {
  try {
    const seguidor_id = req.userId;
    const { seguindo_id } = req.body;

    if (seguidor_id === seguindo_id) {
      return res.status(400).json({ error: 'Você não pode seguir a si mesmo.' });
    }

    // Verificar se já segue
    const jaSegue = await pool.query(
      'SELECT * FROM seguidores WHERE seguidor_id = $1 AND seguindo_id = $2',
      [seguidor_id, seguindo_id]
    );

    if (jaSegue.rows.length > 0) {
      // Deixar de seguir
      await pool.query(
        'DELETE FROM seguidores WHERE seguidor_id = $1 AND seguindo_id = $2',
        [seguidor_id, seguindo_id]
      );
      return res.json({ seguindo: false, message: 'Deixou de seguir.' });
    }

    // Seguir
    await pool.query(
      'INSERT INTO seguidores (seguidor_id, seguindo_id) VALUES ($1, $2)',
      [seguidor_id, seguindo_id]
    );

    res.json({ seguindo: true, message: 'Agora você está seguindo este usuário.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao seguir usuário.' });
  }
};

// Verificar se segue usuário
const verificarSeguindo = async (req, res) => {
  try {
    const seguidor_id = req.userId;
    const { usuario_id } = req.params;

    const resultado = await pool.query(
      'SELECT * FROM seguidores WHERE seguidor_id = $1 AND seguindo_id = $2',
      [seguidor_id, usuario_id]
    );

    res.json({ seguindo: resultado.rows.length > 0 });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao verificar seguidor.' });
  }
};

// Listar quem o usuário está seguindo
const seguindo = async (req, res) => {
  try {
    const usuario_id = req.userId;

    const resultado = await pool.query(
      `SELECT u.id, u.nome, u.bio, u.foto_perfil 
       FROM seguidores s 
       JOIN usuarios u ON s.seguindo_id = u.id 
       WHERE s.seguidor_id = $1
       ORDER BY s.criado_em DESC`,
      [usuario_id]
    );

    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao listar seguindo.' });
  }
};

// Listar seguidores do usuário
const seguidores = async (req, res) => {
  try {
    const usuario_id = req.userId;

    const resultado = await pool.query(
      `SELECT u.id, u.nome, u.bio, u.foto_perfil 
       FROM seguidores s 
       JOIN usuarios u ON s.seguidor_id = u.id 
       WHERE s.seguindo_id = $1
       ORDER BY s.criado_em DESC`,
      [usuario_id]
    );

    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao listar seguidores.' });
  }
};

// Buscar usuários
const buscarUsuarios = async (req, res) => {
  try {
    const { busca } = req.query;
    
    let query = 'SELECT id, nome, bio, foto_perfil FROM usuarios';
    let params = [];

    if (busca) {
      query += ' WHERE nome ILIKE $1';
      params.push(`%${busca}%`);
    }

    query += ' ORDER BY nome LIMIT 50';

    const resultado = await pool.query(query, params);
    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao buscar usuários.' });
  }
};

module.exports = {
  meuPerfil,
  atualizarPerfil,
  alterarSenha,
  estatisticas,
  seguirUsuario,
  verificarSeguindo,
  seguindo,
  seguidores,
  buscarUsuarios
};