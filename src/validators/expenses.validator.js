const validarDespesa = (body) => {
    const { descricao, valor, data, categoria } = body;

    if (!descricao || typeof descricao !== "string" || !descricao.trim()) {
        return { erro: "Descrição obrigatória." };
    }
    const valorNumerico = Number(valor);

    if (!Number.isFinite(valorNumerico) || valorNumerico <= 0) {
        return { erro: "O valor deve ser um número positivo." };
    }
    const dataConvertida = new Date(data);

    if (!data || Number.isNaN(dataConvertida.getTime())) {
        return { erro: "Data inválida." };
    }
    if (
        categoria !== undefined &&
        (typeof categoria !== "string" || !categoria.trim())
    ) {
        return { erro: "Categoria inválida." };
    }

    return {
        dados: {
            descricao: descricao.trim(),
            valor: valorNumerico,
            data: dataConvertida,
            categoria: categoria?.trim() || "outros"
        }
    };
};

export { validarDespesa };