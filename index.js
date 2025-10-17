require("dotenv").config();
const express = require("express");
const jwt = require("jsonwebtoken");
const {tokenStore, addRefreshToken, removeRefreshToken} = require ("./tokens/tokenStore");
const authMiddleware = require ("./middleware/middleware");

const app = express();
app.use(express.json());

const PORT = 3000;

const USERS = [
  { id: 1, username: "nath", password: "root", role: "admin" },
  { id: 2, username: "mari", password: "1234", role: "user" }
];

const DADOS = [
  { user: 1, idade: 22, altura: 1.6 },
  { user: 2, idade: 23, altura: 1.7 },
];

// rota de login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = USERS.find(
    u => u.username === username && u.password === password
  );

  if (!user) return res.status(401).json({ message: "Credenciais Inválidas" });

  const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "15m",
  });

  const refreshToken = jwt.sign({ id: user.id }, process.env.REFRESH_SECRET, {
    expiresIn: "7d",
  });

  res.json({ token, refreshToken });
});

// rota para renovar token
app.post("/refresh", (req, res) =>{
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(401).json({ message: "Token não fornecido" });

  if(!tokenStore.includes(refreshToken)){ return res.status(403).json({message: "Token inválido"})}

  jwt.verify(refreshToken, process.env.REFRESH_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: "Token inválido" });

    const newToken = jwt.sign({ id: decoded.id }, process.env.JWT_SECRET, {
      expiresIn: "15m",
    });

    removeRefreshToken(refreshToken);
    const newRefreshToken = jwt.sign(
      { id: decoded.id },
      process.env.REFRESH_SECRET,
      {
        expiresIn: "7d",
      }
    );
    addRefreshToken(newRefreshToken);

    res.json({ token: newToken, refreshToken: newRefreshToken });
  });
 
})

// rota protegida usuarios
app.get("/usuarios", authMiddleware, (req, res) => {
  res.json({
    message: "Acesso permitido aos usuários!",
    user: req.user,
    usuarios: USERS.map(u => ({ id: u.id, username: u.username, role: u.role })),
  });
});

// rota protegida dados
app.get("/dados", authMiddleware, (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Acesso negado" });
  }

  const userId = req.user.id;

  const user = USERS.find((u) => u.id === userId);
  const dados = DADOS.find((d) => d.user === userId);

  if (!user || !dados) {
    return res.status(404).json({ message: "Usuário não encontrado" });
  }

  res.json({
    id: user.id,
    nome: user.username,
    role: user.role,
    idade: dados.idade,
    altura: dados.altura,
  });
});

// logout
app.post("/logout", (req, res) => {
  const { refreshToken } = req.body;
  if(!refreshToken) return res.status(400).json({message: "Token não fornecido"});
  removeRefreshToken(refreshToken);
  res.json({message: "Logout realizado com sucesso"});

});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
