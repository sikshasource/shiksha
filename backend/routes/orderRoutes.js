import express from "express";
const router = express.Router();

import {
  createOrder,
  getOrders,
  updateOrder
} from "../controllers/orderController.js";

// GET all orders
router.get("/", getOrders);

// CREATE order
router.post("/", createOrder);

// UPDATE order
router.put("/:id", updateOrder);

export default router;