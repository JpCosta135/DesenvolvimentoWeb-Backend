import "dotenv/config";
import express from "express";
import taskRoutes from "./routes/taskRoutes.js";
import authRoutes from "./routes/authRoutes.js";

import { authenticate } from "./middleware/auth.js";

const app = express();
app.use(express.json());

app.use("/tasks", authenticate, taskRoutes);
app.use("/auth", authRoutes);

// Rota não encontrada
app.use((req, res) => {
  res.status(404).json({ error: "Rota não encontrada." });
});

// Erros não tratados (no Express 5, erros em funções async chegam aqui)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Erro interno do servidor." });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
