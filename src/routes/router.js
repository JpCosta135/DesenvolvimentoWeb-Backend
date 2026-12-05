import {Router} from 'express';
import expensesRouter from "./expenses.router.js";
import userRouter from "./user.routes.js";

const router = new Router();

router.use(userRouter);
router.use(expensesRouter);

export default router;
