import { Router } from "express";
import { createAccount, getUser, loginUser, logout } from "../controllers/auth.controller";
import { authMiddleware } from "../middleWare/authMiddleWare";

export const AuthRouter = Router();

AuthRouter.post("/login", loginUser)
AuthRouter.post("/signup", createAccount)
AuthRouter.route("/logout").post(authMiddleware, logout);
AuthRouter.get("/me", authMiddleware, getUser)