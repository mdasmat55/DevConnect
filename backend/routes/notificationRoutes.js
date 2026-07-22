import { getMyNotifications, markNotificationAsRead } from "../controllers/notificationController.js"
import express from "express"
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getMyNotifications);
router.put("/:notificationId/read", authMiddleware, markNotificationAsRead);

export default router;