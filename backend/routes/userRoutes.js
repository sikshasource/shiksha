import express from "express";
import { get, remove } from "../controllers/userController.js";

const router = express.Router();

router.get("/", get);
router.delete("/:id", remove);

export default router;
