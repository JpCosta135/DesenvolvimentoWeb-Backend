import {Router} from "express";
import {createExpense, deleteExpense, getAllCategories,
    getAllExpenses, getExpense, updateExpense} from "../controllers/expenses.controller";

const expenseRouter = new Router();

expenseRouter.post("/expenses",createExpense);
expenseRouter.get("/expenses",getAllExpenses);
expensesRouter.get("expenses/:id",getExpense);
expensesRouter.get("/categories",getAllCategories);
expensesRouter.put("/expenses/:id",updateExpense);
expenseRouter.delete("/expenses/:id",deleteExpense);

export default expenseRouter;