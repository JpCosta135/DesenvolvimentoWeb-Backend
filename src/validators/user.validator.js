const validarCadastro = (body) => {
    const { name, email, password } = body;

    if (!name || typeof name !== "string" || name.trim().length < 2) {
        return { erro: "Nome deve ter pelo menos 2 caracteres." };
    }

    if (
        !email ||
        typeof email !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
        return { erro: "E-mail inválido." };
    }

    if (
        !password ||
        typeof password !== "string" ||
        password.length < 6
    ) {
        return { erro: "A senha deve ter pelo menos 6 caracteres." };
    }

    return {
        dados: {
            nome: name.trim(),
            email: email.trim().toLowerCase(),
            senha: password
        }
    };
};

const validarLogin = (body) => {
    const { email, senha } = body;

    if (
        !email ||
        typeof email !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
        return { erro: "E-mail inválido." };
    }

    if (!senha || typeof senha !== "string") {
        return { erro: "Senha obrigatória." };
    }

    return {
        dados: {
            email: email.trim().toLowerCase(),
            senha
        }
    };
};

export { validarCadastro, validarLogin };