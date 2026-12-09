import express from "express";
import { upload, handleSingleUpload } from "../controllers/uploadController.js";
import { authenticate } from "../middleware/adminAuth.js";

const router = express.Router();

router.post("/", authenticate, upload.single("file"), handleSingleUpload);

export default router;
