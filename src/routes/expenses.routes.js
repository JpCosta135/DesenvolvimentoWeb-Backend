import {Router} from "express";


expenseRouter.post("/expenses",createExpense());

expenseRouter.get("/expenses",getAllExpenses());
expensesRouter.get("expenses/:id",getExpense());
expensesRouter.get("/categories",getAllCategories());

expensesRouter.put("/expenses/:id",updateExpense());

expenseRouter.delete("/expenses/:id",deleteExpense());


const expenseRouter = new Router();

export default expenseRouter;