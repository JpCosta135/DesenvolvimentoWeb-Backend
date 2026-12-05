import {Router} from "express";


expenseRouter.post("/expenses",createExpense());


expenseRouter.get("/expenses",getAllExpenses());
expensesRouter.get("expenses/:id",getExpense());
expensesRouter.get();

expensesRouter.put();

expenseRouter.delete();

app.post('/expenses', async (req, res) => {

})
app.get('/expenses', (req, res) => {

})
app.get('/expenses/:id', (req, res) => {

})
app.put('/expenses/:id', (req, res) => {

})
app.delete('/expenses/:id', (req, res) => {

})

app.get('/categories', (req, res) => {

})

const expenseRouter = new Router();

export default expenseRouter;