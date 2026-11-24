import prisma from "../lib/prisma.js";

// GET /tasks
// Lista TODAS as tarefas, de todos os usuários.
// Problema: qualquer pessoa vê as tarefas de todo mundo.
async function index(req, res) {
  const tasks = await prisma.task.findMany({
    include: { user: { select: { id: true, name: true } } },
    orderBy: { createdAt: "desc" },
  });

  return res.status(200).json(tasks);
}

// POST /tasks
// O dono da tarefa é informado no corpo da requisição (userId).
// Problema: qualquer pessoa cria tarefas em nome de qualquer usuário.
async function store(req, res) {
  const { name, userId } = req.body ?? {};

  if (!name || typeof name !== "string" || name.trim() === "") {
    return res
      .status(400)
      .json({ error: 'O campo "name" é obrigatório e deve ser uma string não vazia.' });
  }

  if (!Number.isInteger(userId)) {
    return res
      .status(400)
      .json({ error: 'O campo "userId" é obrigatório e deve ser um número inteiro.' });
  }

  const user = await prisma.user.findUnique({ where: { id: userId } });

  if (!user) {
    return res
      .status(400)
      .json({ error: `Usuário com id ${userId} não encontrado.` });
  }

  const task = await prisma.task.create({
    data: { name: name.trim(), userId },
  });

  return res.status(201).json(task);
}

export default { index, store };
