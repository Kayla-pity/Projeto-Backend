require("dotenv").config();
const express = require("express");
const pool = require("./src/config/db"); // Importa a conexão com o banco de dados

const app = express();
const PORT = process.env.PORT || 3000;

// MIDDLEWARE: permite ler JSON no body das requisições
app.use(express.json());

// Importa as rotas
const alunosRoutes = require("./src/routes/alunosRoutes")
const turmasRoutes = require("./src/routes/turmasRoutes");
const cursosRoutes = require("./src/routes/cursosRoutes");

// Usa as rotas
app.use("/api/alunos", alunosRoutes);
app.use("/api/turmas", turmasRoutes);
app.use("/api/cursos", cursosRoutes);


// Rota de teste simples
app.get("/", (req, res) => {
  res.send("API REST com Node.js e PostgreSQL está funcionando!");
});

// Iniciar o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`Acesse http://localhost:${PORT}/api/alunos`);
  console.log(`Acesse http://localhost:${PORT}/api/turmas`);
  console.log(`Acesse http://localhost:${PORT}/api/cursos`);
});
