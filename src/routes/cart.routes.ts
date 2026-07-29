import { Router } from "express";
import {
   addToCart,
   removeFromCart,
   checkIfInCart,
} from "../controllers/cart.controller";
import { authMiddleware } from "../middleWare/authMiddleWare";

export const CartRouter = Router();

CartRouter.use(authMiddleware)


CartRouter.post("/cart/add", addToCart);
CartRouter.delete("/cart/remove", removeFromCart);
CartRouter.get("/cart/check", checkIfInCart);

export default CartRouter;
