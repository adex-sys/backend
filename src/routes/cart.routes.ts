import { Router } from "express";
import {
   addToCart,
   removeFromCart,
   checkIfInCart,
} from "../controllers/cart.controller";
import { authMiddleware } from "../middleWare/authMiddleWare";

export const CartRouter = Router();

CartRouter.use(authMiddleware)

CartRouter.post("/add", addToCart);
CartRouter.delete("/remove", removeFromCart);
CartRouter.get("/check", checkIfInCart);

export default CartRouter;