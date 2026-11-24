import bcrypt from "bcryptjs";
import prisma from "../src/lib/prisma.js";

// Senha de todos os usuários de teste: 123456
const passwordHash = await bcrypt.hash("123456", 10);

// Limpa os dados (tarefas antes dos usuários, por causa da chave estrangeira)
await prisma.task.deleteMany();
await prisma.user.deleteMany();

const ana = await prisma.user.create({
  data: { name: "Ana", email: "ana@email.com", password: passwordHash },
});

const bruno = await prisma.user.create({
  data: { name: "Bruno", email: "bruno@email.com", password: passwordHash },
});

await prisma.task.createMany({
  data: [
    { name: "Estudar Prisma", userId: ana.id },
    { name: "Fazer o exercício de React", userId: ana.id, done: true },
    { name: "Preparar a apresentação do trabalho", userId: bruno.id },
    { name: "Revisar relacionamentos", userId: bruno.id },
  ],
});

console.log("Seed concluído: 2 usuários (senha 123456) e 4 tarefas.");
await prisma.$disconnect();
