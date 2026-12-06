import {Router} from "express";
import {userLogin, userRegister} from "../controllers/user.controller.js";

const userRouter = new Router();


userRouter.post("/auth/register", userRegister );
userRouter.post("/auth/login", userLogin);


export default userRouter;
