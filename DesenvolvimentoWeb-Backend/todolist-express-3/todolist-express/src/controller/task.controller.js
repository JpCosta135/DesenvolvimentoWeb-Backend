import Database from "../database.js";

const db = new Database();

const createTask = (req, res) => {
  
  if(req.body == undefined) {
    res
      .status(400)
      .json(
          {
            status: "error",
            message: "JSON com os dados da tarefa é obrigatório"
          }
      );
      return;
  }
  
  const { id, name, done } = req.body;

  console.log(`id: ${id}, name: ${name}, done: ${done}`)

  if (id === undefined || name === undefined || done === undefined) {
    res
      .status(400)
      .json(
          {
            status: "error",
            message: "Os atributos obrigatórios (id, name, done) não foram enviados no JSON"
          }
      );
      return;
  }

  db.insert({id, name, done});
  res.status(201).json({ status: "OK", message: "Tarefa criada com sucesso!" });

}

const updateTask = (req, res) => {
  const { id } = req.params;

  const task = db.getById(parseInt(id));
  if( task == undefined) {
    res
      .status(404)
      .json(
          {
            status: "error",
            message: "O id informado não corresponde a nenhuma tarefa cadastrada."
          }
      );
    return;
  }

  if(req.body == undefined) {
    res
      .status(400)
      .json(
          {
            status: "error",
            message: "JSON com os dados da tarefa é obrigatório"
          }
      );
    return;
  }
  
  const { name, done } = req.body;

  if ( name === undefined || done === undefined) {
    res
      .status(400)
      .json(
          {
            status: "error",
            message: "Os atributos obrigatórios (name, done) não foram enviados no JSON"
          }
      );
      return;
  }

  db.update(parseInt(id), { name, done});
  res.status.apply(200).json({ status: "OK", message: "Tarefa atualziada com sucesso!" });
}

const deleteTask = (req, res) => {
  const { id } = req.params;
  db.delete(parseInt(id));
  res.status(204).send({status: "OK", message: "Tarefa excluída com sucesso!"});  
}

const getTaskById = (req, res) => {
  const { id } = req.params;
  const task = db.getById(parseInt(id));
  if( task == undefined) {
    res
      .status(404)
      .json(
          {
            status: "error",
            message: "O id informado não corresponde a nenhuma tarefa cadastrada."
          }
      );
    return;
  }
  res.status(200).json(task);
}

const getAllTasks = (req, res) => {
  const tasks = db.getAll();
  res.status(200).json(tasks);
}

export {
    createTask,
    updateTask,
    deleteTask,
    getTaskById,
    getAllTasks
};