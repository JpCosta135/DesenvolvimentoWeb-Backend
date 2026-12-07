import { prisma } from "../../lib/prisma.js";

const criar = async (dados) => {
    return prisma.expense.create({
        data: dados
    });
};

const listar = async (usuarioId, filtros = {}) => {
    const where = { usuarioId };

    if (filtros.categoria) {
        where.categoria = filtros.categoria;
    }

    if (filtros.data) {
        const inicio = new Date(`${filtros.data}T00:00:00`);
        const fim = new Date(`${filtros.data}T23:59:59.999`);

        if (Number.isNaN(inicio.getTime())) {
            throw new Error("Data de filtro inválida.");
        }

        where.data = {
            gte: inicio,
            lte: fim
        };
    }

    return prisma.expense.findMany({
        where,
        orderBy: { data: "desc" },
        skip: filtros.skip ?? 0,
        take: filtros.limite ?? 20
    });
};

const buscar = async (id, usuarioId) => {
    return prisma.expense.findFirst({
        where: { id, usuarioId }
    });
};

const atualizar = async (id, usuarioId, dados) => {
    const existente = await buscar(id, usuarioId);

    if (!existente) return null;

    return prisma.expense.update({
        where: { id },
        data: dados
    });
};

const remover = async (id, usuarioId) => {
    const existente = await buscar(id, usuarioId);

    if (!existente) return false;

    await prisma.expense.delete({
        where: { id }
    });

    return true;
};

const listarCategorias = async (usuarioId) => {
    return prisma.category.findMany({
        where: { usuarioId },
        orderBy: { nome: "asc" }
    });
};

export {
    criar,
    listar,
    buscar,
    atualizar,
    remover,
    listarCategorias
};