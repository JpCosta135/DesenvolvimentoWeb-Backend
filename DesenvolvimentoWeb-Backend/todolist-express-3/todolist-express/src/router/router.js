import { Router } from "express";
import taskRouter from "./task.router.js";
import userRouter from "./user.router.js";

const router = new Router();

router.use(taskRouter);
router.use(userRouter);

export default router;