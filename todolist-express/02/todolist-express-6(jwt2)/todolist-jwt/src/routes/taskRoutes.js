import { Router } from "express";
import taskController from "../controllers/taskController.js";

const router = Router();

router.get("/", taskController.index);
router.post("/", taskController.store);

export default router;
