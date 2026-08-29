import express from "express";
import { getCodingStats } from "../controllers/statsController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/coding", authMiddleware, getCodingStats);

export default router;
