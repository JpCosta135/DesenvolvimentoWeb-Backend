import crypto from "node:crypto";
import { PrismaClient } from "../generated/prisma/index.js";

const prisma = new PrismaClient();

function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString("hex");
    const hash = crypto.scryptSync(password, salt, 64).toString("hex");
    return `${salt}:${hash}`;
}

async function main() {
    const user = await prisma.user.upsert({
        where: { email: "ana.silva@exemplo.com" },
        update: {},
        create: {
            nome: "Ana Silva",
            email: "ana.silva@exemplo.com",
            senhaHash: hashPassword("SenhaForte123!"),
        },
    });

    const categoriasNomes = [
        "Alimentação",
        "Transporte",
        "Moradia",
        "Saúde",
        "Lazer",
        "outros",
    ];

    for (const nome of categoriasNomes) {
        await prisma.category.upsert({
            where: {
                usuarioId_nome: {
                    usuarioId: user.id,
                    nome,
                },
            },
            update: {},
            create: {
                nome,
                usuarioId: user.id,
            },
        });
    }

    // Evita duplicar despesas se o seed for executado novamente
    const existingExpenses = await prisma.expense.count({
        where: { usuarioId: user.id },
    });

    if (existingExpenses === 0) {
        await prisma.expense.createMany({
            data: [
                {
                    descricao: "Supermercado do mês",
                    valor: "485.90",
                    data: new Date("2026-12-02T10:30:00-03:00"),
                    categoria: "Alimentação",
                    usuarioId: user.id,
                },
                {
                    descricao: "Corrida de aplicativo",
                    valor: "24.50",
                    data: new Date("2026-12-03T18:15:00-03:00"),
                    categoria: "Transporte",
                    usuarioId: user.id,
                },
                {
                    descricao: "Conta de energia elétrica",
                    valor: "210.00",
                    data: new Date("2026-12-05T09:00:00-03:00"),
                    categoria: "Moradia",
                    usuarioId: user.id,
                },
                {
                    descricao: "Item avulso sem categoria específica",
                    valor: "39.99",
                    data: new Date("2026-12-06T14:00:00-03:00"),
                    usuarioId: user.id, // usa o @default("outros")
                },
            ],
        });
    }

    console.log(`Seed concluído para o usuário: ${user.email} (id: ${user.id})`);
}

main()
    .catch((error) => {
        console.error("Erro ao executar o seed:", error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });