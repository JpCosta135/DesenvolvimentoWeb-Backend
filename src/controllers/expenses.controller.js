import Repository from "../repository"
Repository = new Repository()

const createExpense = async (req, res) => {
    try {
        const {erro, dados } = validarDespesa(req.body);
        if (erro) return res.status(400).json({ erro });

        const despesa = await salvarDespesa({ ...dados, usuarioId: req.usuarioId });
        return res.status(201).json({ despesa });
    } catch (err) {
                console.error(err);
                return res.status(500).json({ erro: "Erro interno do servidor."});
        }
};cle
const getAllExpenses = async (req, res) => {
    try {
        const pagina = Math.max(parseInt(req.query.pagina) || 1,1);
        const limite = Math.min(parseInt(req.query.limite || 20,1),100);
        const despesas = await service.listar(req.usuarioId, {
            categoria: req.query.categoria,
            data:   req.query.date
        })
    } catch (err) {
        console.error(err);
        return res.status(500).json ({erro: "Erro interno do servidor."});
    }
};
const getExpense = async (req, res) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ erro: "Id inválido." });
        }
        const despesa = await service.buscar(id, req.usuarioId);
        if (!despesa) {
            return res.status(404).json ({ erro : "Despesa não encontrada."})
        }
        return res.status(200).json(despesa);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ erro: "Erro interno do servidor."});
    }

};
const getAllCategories = async (req, res) => {
    try {
        const categoria = await service.listar(req.usuarioId);
        return res.status(200).json(categorias);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ erro: "Erro interno do servidor."});
    }
};
const updateExpense = async (req, res) => {
    try {
        const {erro: erroId, id} = lerId(req.params.id);
        if (erroId) return res.status(400).json({erro: erroId});
        const {erro, dados} = validarDespesa(req.body);
        if (erro) return res.status(400).json({erro});
        const despesa = await service.atualizar(id, req.usuarioId, dados);
        if (!despesa) {
            return res.status(404).json({erro: "Despesa não encontrada."});
        }
        return res.status(200).json(despesa);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ erro: "Erro interno do servidor."});
    }
}
const deleteExpense = async (req, res) => {
    try {
        const {erro: erroId, id} = lerId(req.params.id);
        if (erroId) return res.status(400).json({erro: erroId});
        const removida = await service.remover(id, req.usuarioId);
        if (!removida) {
            return res.status(404).json({erro: "Despesa não encontrada."})
        }
        return res.status(204).send();
    } catch (err) {
        console.error(err);
        return res.status(500).json({ erro: "Erro interno do servidor."});
    }
};

export { createExpense,
        updateExpense,
        deleteExpense,
        getAllCategories,
        getExpense,
        getAllExpenses }