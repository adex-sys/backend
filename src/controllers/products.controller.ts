import { Request, Response } from "express";
import { Furniture } from "../models/furniture.model";

export const getAllProducts = async (_req: Request, res: Response) => {
  try {
    const products = await Furniture.findAll();
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch products" });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  try {
    const productId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    if (!productId) {
      return res.status(400).json({ message: "Invalid product id" });
    }

    const product = await Furniture.findByPk(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch product" });
  }
};