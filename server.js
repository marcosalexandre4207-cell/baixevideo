
const express = require("express");
const cors = require("cors");
const path = require("path");
const multer = require("multer");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

const pasta = path.join(__dirname, "uploads");

if (!fs.existsSync(pasta)) {
  fs.mkdirSync(pasta, { recursive: true });
}

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, pasta),
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + Math.random().toString(36).slice(2) + ".mp4");
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    cb(null, file.mimetype.startsWith("video/"));
  }
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/health", (req, res) => {
  res.json({ status: "online" });
});

app.post("/api/enviar", upload.single("video"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ erro: "Envie um vídeo válido." });
  }

  res.json({
    mensagem: "Vídeo recebido com sucesso!",
    downloadUrl: "/api/baixar/" + req.file.filename
  });
});

app.get("/api/baixar/:arquivo", (req, res) => {
  const arquivo = path.basename(req.params.arquivo);
  const caminho = path.join(pasta, arquivo);

  if (!fs.existsSync(caminho)) {
    return res.status(404).json({ erro: "Vídeo não encontrado." });
  }

  res.download(caminho);
});

app.listen(PORT, () => {
  console.log("BaixaVídeo online na porta " + PORT);
});
