import bcrypt from "bcrypt";
import { prisma } from "../../lib/prisma.js";

const cadastrarUsuario = async ({ nome, email, senha }) => {
    const emailNormalizado = email.trim().toLowerCase();

    const existente = await prisma.user.findUnique({
        where: { email: emailNormalizado }
    });

    if (existente) {
        const erro = new Error("Este e-mail já está cadastrado.");
        erro.status = 409;
        throw erro;
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    return prisma.user.create({
        data: {
            nome: nome.trim(),
            email: emailNormalizado,
            senhaHash
        },
        select: {
            id: true,
            nome: true,
            email: true
        }
    });
};

const autenticarUsuario = async ({ email, senha }) => {
    const usuario = await prisma.user.findUnique({
        where: { email: email.trim().toLowerCase() }
    });

    if (!usuario) return null;

    const senhaValida = await bcrypt.compare(senha, usuario.senhaHash);

    if (!senhaValida) return null;

    return {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email
    };
};

export { cadastrarUsuario, autenticarUsuario };