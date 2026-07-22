import express from "express";
import {
  createProject,
  getMyProjects,
  updateProject,
  deleteProject,
  getProjectsByUser
} from "../controllers/projectController.js";

import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/user/:userId", getProjectsByUser);

router.get("/my-projects", authMiddleware, getMyProjects);

router.post("/", authMiddleware, createProject);

router.put("/:projectId", authMiddleware, updateProject);

router.delete("/:projectId", authMiddleware, deleteProject);

export default router;