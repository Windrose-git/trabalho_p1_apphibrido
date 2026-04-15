const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Banco temporário
let users = [];

// 🔹 ROTA TESTE (IMPORTANTE)
app.get('/', (req, res) => {
  res.send('API funcionando 🚀');
});

// 🔹 CADASTRO
app.post('/register', (req, res) => {
  console.log("📥 Dados recebidos:", req.body);

  const { nome, email, senha } = req.body;

  // 🔴 validação básica
  if (!nome || !email || !senha) {
    return res.status(400).json({ message: 'Preencha todos os campos' });
  }

  const exists = users.find(u => u.email === email);

  if (exists) {
    return res.status(400).json({ message: 'Usuário já existe' });
  }

  users.push({ nome, email, senha });

  console.log("👤 Usuários:", users);

  res.json({ message: 'Cadastrado com sucesso' });
});

// 🔹 LOGIN
app.post('/login', (req, res) => {
  console.log("🔐 Tentativa de login:", req.body);

  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ message: 'Preencha todos os campos' });
  }

  const user = users.find(u => u.email === email && u.senha === senha);

  if (!user) {
    return res.status(401).json({ message: 'Email ou senha inválidos' });
  }

  res.json({ message: 'Login sucesso', user });
});

// 🔹 INICIAR SERVIDOR
app.listen(3000, '0.0.0.0', () => {
  console.log('🚀 Servidor rodando!');
});