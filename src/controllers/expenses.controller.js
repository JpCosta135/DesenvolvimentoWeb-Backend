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
const getAllExpenses = (req, res) => {



};
const getExpense = (req, res) => {



};
const getAllCategories = (req, res) => {



};
const updateExpense = (req, res) => {


};
const deleteExpense = (req, res) => {



};

export {
        createExpense,
        updateExpense,
        deleteExpense,
        getAllCategories,
        getExpense,
        getAllExpenses
        }