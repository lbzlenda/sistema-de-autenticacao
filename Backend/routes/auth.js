const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../db");

const router = express.Router();

function validateRegisterBody(body) {
  const errors = [];
  const { name, email, password, confirmPassword } = body;

  if (!name || name.trim().length < 2)
    errors.push("Nome deve ter pelo menos 2 caracteres.");

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.push("E-mail inválido.");

  if (!password || password.length < 6)
    errors.push("Senha deve ter pelo menos 6 caracteres.");

  if (password !== confirmPassword)
    errors.push("Senha e confirmação de senha não coincidem.");

  return errors;
}

// POST /auth/register
router.post("/register", (req, res) => {
  const errors = validateRegisterBody(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ message: errors.join(" ") });
  }

  const { name, email, password } = req.body;

  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
  if (existing) {
    return res.status(409).json({ message: "E-mail já cadastrado." });
  }

  const hashed = bcrypt.hashSync(password, 10);

  db.prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)").run(
    name.trim(),
    email.toLowerCase(),
    hashed
  );

  return res.status(201).json({ message: "Usuário cadastrado com sucesso!" });
});

// POST /auth/login
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "E-mail e senha são obrigatórios." });
  }

  const user = db
    .prepare("SELECT * FROM users WHERE email = ?")
    .get(email.toLowerCase());

  if (!user) {
    return res.status(401).json({ message: "Credenciais inválidas." });
  }

  const match = bcrypt.compareSync(password, user.password);
  if (!match) {
    return res.status(401).json({ message: "Credenciais inválidas." });
  }

  return res.status(200).json({
    message: "Login realizado com sucesso!",
    user: { id: user.id, name: user.name, email: user.email },
  });
});

// GET /auth/users?page=1&limit=5
router.get("/users", (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 5));
  const offset = (page - 1) * limit;

  const { count: total } = db
    .prepare("SELECT COUNT(*) as count FROM users")
    .get();

  const users = db
    .prepare(
      "SELECT id, name, email, created_at FROM users ORDER BY created_at DESC LIMIT ? OFFSET ?"
    )
    .all(limit, offset);

  return res.json({
    users,
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  });
});

module.exports = router;
