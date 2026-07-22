import express from "express";
import {
  createPost,
  getAllPosts,
  likePost,
  commentPost,
  deletePost,
  getPost,
  getUserPosts,
  deleteComment
} from "../controllers/postController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { validateObjectId } from "../middleware/validateObjectId.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get("/", getAllPosts);

router.get("/user/:id", validateObjectId, getUserPosts);

router.get("/:id", validateObjectId, getPost);

router.post(
  "/",
  authMiddleware,
  upload.fields([
    {
      name: "postImages",
      maxCount: 4,
    },
  ]),
  createPost
);

router.post("/:id/like", authMiddleware, validateObjectId, likePost);

router.post("/:id/comment", authMiddleware, validateObjectId, commentPost);

router.delete(
  "/:postId/comments/:commentId",
  authMiddleware,
  validateObjectId,
  deleteComment
);

router.delete("/:id", authMiddleware, validateObjectId, deletePost);


export default router;
