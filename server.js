
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Exibir o site
app.use(express.static(__dirname));

// Página inicial
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Verificar servidor
app.get("/health", (req, res) => {
  res.json({ status: "online" });
});

// Processamento de links
app.post("/api/processar", (req, res) => {
  const { url } = req.body;

  if (!url || !url.includes("tiktok.com")) {
    return res.status(400).json({
      erro: "Link inválido."
    });
  }

  res.status(501).json({
    mensagem: "Processamento ainda não implementado."
  });
});

app.listen(PORT, () => {
  console.log("BaixaVídeo iniciado na porta " + PORT);
});
