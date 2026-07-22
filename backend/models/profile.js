import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    headline: {
      type: String,
      trim: true,
      maxlength: 100,
    },

    bio: {
      type: String,
      trim: true,
      maxlength: 500,
    },

    skills: [
      {
        type: String,
        trim: true,
      },
    ],

    // Profile Picture
    avatar: {
      type: String,
      default: "",
    },

    // LinkedIn-style Cover Photo
    coverImage: {
      type: String,
      default: "",
    },

    // Location
    location: {
      type: String,
      trim: true,
      default: "",
    },

    // Current Company / College
    currentPosition: {
      type: String,
      trim: true,
      default: "",
    },

    socialLinks: {
      github: {
        type: String,
        trim: true,
      },

      linkedin: {
        type: String,
        trim: true,
      },

      portfolio: {
        type: String,
        trim: true,
      },

      leetcode: {
        type: String,
        trim: true,
      },

      codeforces: {
        type: String,
        trim: true,
      },
    },
  },
  {
    timestamps: true,
  }
);

export const Profile = mongoose.model("Profile", profileSchema);