import express from "express";
import {
  getAllProducts,
  getProductById,
  getCategories,
  createProduct,
  deleteProduct,
} from "../controllers/products.controllers.js";

const router = express.Router();

router.get("/products", getAllProducts);
router.get("/products/:id", getProductById);
router.get("/categories", getCategories);
router.post("/products", createProduct);
router.delete("/products/:id", deleteProduct);

export default router;
