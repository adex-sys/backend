import { RequestHandler } from "express";
import { CartItem } from "../models/cart.model";
import { AddToCartPayload, CartCheckParams, RemoveFromCartPayload, } from "../types/cart.types";

export const addToCart: RequestHandler = async (req, res) => {
   const cartItem = req.body as AddToCartPayload;
   const userId = req.user?.id;

   if (!userId) {
      return res.status(401).json({
         message: "Unauthorized",
      });
   }

   try {
      const existingItem = await CartItem.findOne({
         where: {
            userId,
            id: cartItem.id,
         },
      });

      if (existingItem) {
         return res.status(409).json({
            message: "Item already in cart",
         });
      }

      const item = await CartItem.create({
         ...cartItem,
         userId,
      });

      return res.status(201).json({
         message: "Added to cart",
         cartItem: item,
      });
   } catch (err) {
      console.error(err);

      return res.status(500).json({
         message: "Something went wrong",
      });
   }
};
export const removeFromCart: RequestHandler = async (req, res) => {
   const userId = req.user?.id;
   const { id } = req.body as RemoveFromCartPayload;

   if (!userId) {
      return res.status(401).json({
         message: "Unauthorized",
      });
   }

   try {
      const deleted = await CartItem.destroy({
         where: {
            id,
            userId,
         },
      });

      if (!deleted) {
         return res.status(404).json({
            message: "Item not found in cart",
         });
      }

      return res.status(200).json({
         message: "Removed from cart",
      });
   } catch (err) {
      console.error(err);

      return res.status(500).json({
         message: "Something went wrong",
      });
   }
};
export const checkIfInCart: RequestHandler = async (req, res) => {
   const userId = req.user?.id;
   const { id } = req.query as unknown as CartCheckParams;

   if (!userId) {
      return res.status(401).json({
         message: "Unauthorized",
      });
   }

   try {
      const cartItem = await CartItem.findOne({
         where: {
            id,
            userId,
         },
      });

      return res.status(200).json({
         inCart: !!cartItem,
      });
   } catch (err) {
      console.error(err);

      return res.status(500).json({
         message: "Something went wrong",
      });
   }
};

export const getCart: RequestHandler = async (req, res) => {
   const userId = req.user?.id;

   if (!userId) {
      return res.status(401).json({
         message: "Unauthorized",
      });
   }

   try {
      const cartItems = await CartItem.findAll({
         where: { userId },
      });

      return res.status(200).json(cartItems);
   } catch (err) {
      console.error(err);

      return res.status(500).json({
         message: "Failed to fetch cart",
      });
   }
};