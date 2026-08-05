import express from "express";
import { loginAdmin, getDashboard } from "../controllers/adminController.js";

const router = express.Router();

router.post("/login", loginAdmin);
router.get("/dashboard", getDashboard);

export default router;