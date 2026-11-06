import Database from "../database.js";

const db = new Database();

const createTask = async (req, res) => {
    const { name, done } = req.body;
    if( name == undefined || done == undefined) {
        res.status(400).json({status: "error", message: "deve ser enviados os campos name e done"});    
        return;
    }

    const task = await db.insert({ name, done });
    res.status(201).json({status: "OK", message: "Cadastrado com sucesso!"});
}

const updateTask = async (req, res) => {
    const { id:idStr } = req.params;
    const id = parseInt(idStr);
    const task = await db.getById(id);
    if(task == undefined ){
         res.status(404).json({status: "error", message: "não existe nenhuma tarefa cadastrada com o id informado"});    
        return;
    }

    const { name, done} = req.body;
    if(name == undefined || done == undefined) {
        res.status(400).json({status: "error", message: "deve ser enviados os campos name e done"});    
        return;
    }

    await db.update( id, {name, done} );
    res.status(200).json({status: "OK", message: "Alterado com sucesso!"});
}

const deleteTask = async (req, res) => {
    const { id:idStr } = req.params;
    const id = parseInt(idStr);

    const task = await db.getById(id);
    if(task == undefined ){
         res.status(404).json({status: "error", message: "não existe nenhuma tarefa cadastrada com o id informado"});    
        return;
    }

    await db.delete(id);
    res.status(204).json({status: "OK", message: "Excluído com sucesso!"});
}

const getTaskById = async (req, res) => {
    const { id:idStr } = req.params;
    const id = parseInt(idStr);

    const task = await db.getById(id);
    if(task == undefined ){
         res.status(404).json({status: "error", message: "não existe nenhuma tarefa cadastrada com o id informado"});    
        return;
    }

    res.status(200).json(task);
}

const getAllTasks = async (req, res) =>{
    const tasks = await db.getAll()
    res.status(200).json(tasks);
}

export {
    createTask,
    updateTask,
    deleteTask,
    getTaskById,
    getAllTasks
}