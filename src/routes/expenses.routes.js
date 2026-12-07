import {Router} from "express";
import {createExpense, deleteExpense, getAllCategories,
    getAllExpenses, getExpense, updateExpense} from "../controllers/expenses.controller.js";
import auth from "../outer/middlewares/auth.js";


const expenseRouter = new Router();
expenseRouter.use(auth)

expenseRouter.post("/expenses",createExpense);
expenseRouter.get("/expenses",getAllExpenses);
expenseRouter.get("expenses/:id",getExpense);
expenseRouter.get("/categories",getAllCategories);
expenseRouter.put("/expenses/:id",updateExpense);
expenseRouter.delete("/expenses/:id",deleteExpense);

export default expenseRouter;