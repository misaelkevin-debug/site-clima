
// Importando bibliotecas
const express = require("express");
const app = express();
const port = 3000;

// Dados de exemplo
const climas = {
  "sao-paulo": { cidade: "São Paulo", temperatura: 25, condicao: "Ensolarado" },
  "damasco": { cidade: "Damasco", temperatura: 30, condicao: "Quente e seco" },
  "dhaka": { cidade: "Dhaka", temperatura: 28, condicao: "Úmido" },
};

// Página inicial
app.get("/", (req, res) => {
  res.send(`
    <h1>🌤️ Serviço de Clima</h1>
    <p>Use os links abaixo para ver o clima de cada cidade:</p>
    <ul>
      <li><a href="/api/clima">Todas as cidades</a></li>
      <li><a href="/api/clima/sao-paulo">São Paulo</a></li>
      <li><a href="/api/clima/damasco">Damasco</a></li>
      <li><a href="/api/clima/dhaka">Dhaka</a></li>
    </ul>
  `);
});

// Endpoint para todos os climas
app.get("/api/clima", (req, res) => {
  res.json(climas);
});

// Endpoint para cidade específica
app.get("/api/clima/:cidade", (req, res) => {
  const cidade = req.params.cidade.toLowerCase();
  const clima = climas[cidade];
  if (clima) {
    res.json(clima);
  } else {
    res.status(404).json({ erro: "Cidade não encontrada" });
  }
});

// Iniciando servidor
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
