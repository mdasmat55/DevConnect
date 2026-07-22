import express from "express"
import { authMiddleware } from "../middleware/authMiddleware.js";
import {
  sendConnectionRequest,
  acceptConnectionRequest,
  rejectConnectionRequest,
  getPendingRequests,
  getMyConnections,
  getConnectionStatus
} from "../controllers/connectionController.js";

const router = express.Router();

router.post("/request/:userId", authMiddleware, sendConnectionRequest);

router.put("/accept/:connectionId", authMiddleware, acceptConnectionRequest);

router.put("/reject/:connectionId", authMiddleware, rejectConnectionRequest);

router.get("/requests", authMiddleware, getPendingRequests);

router.get("/my-connections", authMiddleware, getMyConnections);

router.get("/status/:userId", authMiddleware, getConnectionStatus);

export default router;