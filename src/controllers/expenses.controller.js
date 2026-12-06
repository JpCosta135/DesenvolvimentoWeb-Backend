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
};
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
const getAllCategories = (req, res) => {

};
const updateExpense = (req, res) => {

};
const deleteExpense = (req, res) => {

};

export { createExpense,
        updateExpense,
        deleteExpense,
        getAllCategories,
        getExpense,
        getAllExpenses }