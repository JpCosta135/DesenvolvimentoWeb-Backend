import { Router } from "express";

import {
    createTask,
    updateTask,
    deleteTask,
    getTaskById,
    getAllTasks
} from "../controller/task.controller.js"

const taskRouter = new Router();


taskRouter.post("/tasks", createTask);
taskRouter.put("/tasks/:id", updateTask);
taskRouter.delete("/tasks/:id", deleteTask);
taskRouter.get("/tasks/:id", getTaskById);
taskRouter.get("/tasks", getAllTasks);

export default taskRouter;