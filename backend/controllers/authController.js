const pool = require('../config/database');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Registrar novo usuário
const registrar = async (req, res) => {
  try {
    const { nome, email, senha, bio } = req.body;

    // Verificar se usuário já existe
    const usuarioExiste = await pool.query(
      'SELECT * FROM usuarios WHERE email = $1',
      [email]
    );

    if (usuarioExiste.rows.length > 0) {
      return res.status(400).json({ error: 'Email já cadastrado.' });
    }

    // Criptografar senha
    const senhaHash = await bcrypt.hash(senha, 10);

    // Inserir usuário
    const resultado = await pool.query(
      'INSERT INTO usuarios (nome, email, senha, bio) VALUES ($1, $2, $3, $4) RETURNING id, nome, email, bio, role, criado_em',
      [nome, email, senhaHash, bio]
    );

    const usuario = resultado.rows[0];

    
    const token = jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, {
      expiresIn: '7d',
    });

    res.status(201).json({ usuario, token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao registrar usuário.' });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { email, senha } = req.body;

    // Buscar usuário
    const resultado = await pool.query(
      'SELECT * FROM usuarios WHERE email = $1',
      [email]
    );

    if (resultado.rows.length === 0) {
      return res.status(401).json({ error: 'Email ou senha incorretos.' });
    }

    const usuario = resultado.rows[0];

    // Verificar senha
    const senhaCorreta = await bcrypt.compare(senha, usuario.senha);

    if (!senhaCorreta) {
      return res.status(401).json({ error: 'Email ou senha incorretos.' });
    }

    // Gerar token
    const token = jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, {
      expiresIn: '7d',
    });

    // Remover senha do retorno
    delete usuario.senha;

    res.json({ usuario, token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao fazer login.' });
  }
};

module.exports = { registrar, login };