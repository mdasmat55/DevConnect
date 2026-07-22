
import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  title: {
    type: String,
    required: true,
    trim: true,
    maxlength:100
  },

  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },

  githubUrl: {
    type: String,
    trim:true
  },

  liveUrl: {
    type: String,
    trim:true
  },

  techStack: [
    {
      type: String,
      trim:true
    }
  ]
}, { timestamps: true });

export const Project = mongoose.model("Project", projectSchema);