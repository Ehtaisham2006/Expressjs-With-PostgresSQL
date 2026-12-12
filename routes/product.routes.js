import express from "express";

import {
  addProduct,
  getProducts,
  getSingleProduct
} from "../controllers/product.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/upload.middleware.js";

const router = express.Router();

// JWT required for adding products
router.post(
  "/",
  authenticate,
  upload.array("images", 5),
  addProduct
);

// Public product listing
router.get("/", getProducts);
router.get("/:id",getSingleProduct)


export default router;