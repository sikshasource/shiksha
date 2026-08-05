import express from "express";
const router = express.Router();

import {
  createCustomRequest,
  getCustomRequests,
  deleteCustomRequest
} from "../controllers/customRequestController.js";

// GET all requests
router.get("/", getCustomRequests);

// CREATE request
router.post("/", createCustomRequest);

// DELETE request
router.delete("/:id", deleteCustomRequest);

export default router;