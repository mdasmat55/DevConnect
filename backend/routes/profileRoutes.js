import express from "express";

import upload from "../middleware/upload.js";

import { createProfile, getUserProfile, updateProfile, getMyProfile, getProfileByUser, searchUsers } from "../controllers/profileController.js";
import { validateObjectId } from "../middleware/validateObjectId.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/me", authMiddleware, getMyProfile);

router.get("/search", searchUsers);

router.get("/user/:userId", getProfileByUser);

router.post(
  "/",
  authMiddleware,
  upload.fields([
    {
      name: "avatar",
      maxCount: 1,
    },
    {
      name: "coverImage",
      maxCount: 1,
    },
  ]),
  createProfile
);

router.put(
  "/",
  authMiddleware,
  upload.fields([
    {
      name: "avatar",
      maxCount: 1,
    },
    {
      name: "coverImage",
      maxCount: 1,
    },
  ]),
  updateProfile
);
router.get("/:id", validateObjectId, getUserProfile);

export default router;