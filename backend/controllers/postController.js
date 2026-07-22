import { Post } from "../models/post.js"
import { Notification } from "../models/notification.js";
import { User } from "../models/user.js";
import { Profile } from "../models/profile.js";

const attachAuthorProfiles = async (posts) => {
  const postList = Array.isArray(posts) ? posts : [posts];
  const userIds = postList
    .map((post) => post.user?._id?.toString() || post.user?.toString())
    .filter(Boolean);

  const profiles = await Profile.find({
    user: { $in: userIds }
  })
    .select("user headline avatar currentPosition location")
    .lean();

  const profileByUserId = new Map(
    profiles.map((profile) => [profile.user.toString(), profile])
  );

  const withProfiles = postList.map((post) => {
    const plainPost = typeof post.toObject === "function" ? post.toObject() : post;
    const userId = plainPost.user?._id?.toString() || plainPost.user?.toString();

    return {
      ...plainPost,
      authorProfile: profileByUserId.get(userId) || null,
    };
  });

  return Array.isArray(posts) ? withProfiles : withProfiles[0];
};

export const createPost = async (req, res) => {
  try {
    const { content } = req.body;
    const images = req.files?.postImages?.map((file) => file.path) || [];

    const userId = req.user.userId;

    if ((!content || !content.trim()) && images.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Post needs text or an image"
      });
    }

    const post = new Post({
      user: userId,
      content: content?.trim() || "",
      images
    });

    await post.save();
    return res.status(201).json({
      success: true,
      message: "Post created successfully"
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }
};

export const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("user", "username email")//returns array of posts
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      posts: await attachAuthorProfiles(posts)
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};

export const likePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user.userId;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found"
      });
    }

    const alreadyLiked = post.likes.some(
      id => id.toString() === userId
    );

    if (alreadyLiked) {

      post.likes.pull(userId);

      await post.save();

      return res.status(200).json({
        success: true,
        message: "Post unliked"
      });
    }

    post.likes.push(userId);
    await post.save();

    if (post.user.toString() !== userId) {

      const likedByUser = await User.findById(userId).select("username");

      const existingNotification = await Notification.findOne({
        sender: userId,
        receiver: post.user,
        type: "post_like",
        isRead: false
      });

      if (!existingNotification) {
        await Notification.create({
          sender: userId,
          receiver: post.user,
          type: "post_like",
          message: `${likedByUser.username} liked your post.`,
          relatedUser: userId,
          relatedPost: post._id
        });
      }
    }

    return res.status(200).json({
      success: true,
      message: "Post liked Successfully"
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

export const commentPost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user.userId;

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found"
      });
    }

    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        success: false,
        message: "comment cannot be empty"
      });
    }

    post.comments.push({
      user: userId,
      text
    });

    await post.save();

    if (post.user.toString() !== userId) {

      const commentedByUser = await User.findById(userId).select("username");

      await Notification.create({
        sender: userId,
        receiver: post.user,
        type: "post_comment",
        message: `${commentedByUser.username} commented on your post.`,
        relatedUser: userId,
        relatedPost: post._id
      });

    }

    return res.status(200).json({
      success: true,
      message: "comment posted successfully"
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

export const deletePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user.userId;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post unavailable"
      });
    }

    if (post.user.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Not authorized"
      });
    }

    await post.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Post deleted successfully"
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

export const getPost = async (req, res) => {
  try {
    const postId = req.params.id;

    const post = await Post.findById(postId)
      .populate("user", "username email")
      .populate("comments.user", "username email");

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post unavailable"
      });
    }
    return res.status(200).json({
      success: true,
      post: await attachAuthorProfiles(post)
    })

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

export const getUserPosts = async (req, res) => {
  try {
    const posts = await Post.find({
      user: req.params.id
    })
      .populate("user", "username email")
      .sort({ createdAt: - 1 });

    return res.status(200).json({
      success: true,
      posts: await attachAuthorProfiles(posts)
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

export const deleteComment = async (req, res) => {
  try {
    const { postId, commentId } = req.params

    const userId = req.user.userId

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found"
      });
    }

    const comment = post.comments.id(commentId);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found"
      });
    }

    const isCommentOwner = comment.user.toString() === userId;//commentOwner
    const isPostOwner = post.user.toString() === userId;//postOwner

    if (!isCommentOwner && !isPostOwner) {//neigther commentOwner nor postOwner
      return res.status(403).json({
        success: false,
        message: "Not authorized"
      });
    }

    comment.deleteOne();
    await post.save();

    return res.status(200).json({
      success: true,
      message: "Comment deleted successfully"
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};
