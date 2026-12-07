import {Router} from 'express';
import expensesRouter from "./routes/expenses.routes.js";
import userRouter from "./routes/user.routes.js";

const router = new Router();

router.use(userRouter);
router.use(expensesRouter);

export default router;
