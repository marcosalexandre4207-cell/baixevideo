
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("BaixaVídeo está online!");
});

app.get("/health", (req, res) => {
  res.json({ status: "online" });
});

app.post("/api/processar", (req, res) => {
  const { url } = req.body;

  if (!url || !url.includes("tiktok.com")) {
    return res.status(400).json({
      erro: "Link inválido"
    });
  }

  res.status(501).json({
    mensagem: "Aguardando conexão com o serviço de processamento."
  });
});

app.listen(PORT, () => {
  console.log("BaixaVídeo iniciado na porta " + PORT);
});
