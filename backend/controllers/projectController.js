import { Project } from "../models/project.js";

export const createProject = async (req, res) => {
  try {
    const {
      title,
      description,
      githubUrl,
      liveUrl,
      techStack
    } = req.body;

    const userId = req.user.userId;

    const project = await Project.create({
      user: userId,
      title,
      description,
      githubUrl,
      liveUrl,
      techStack
    });

    return res.status(201).json({
      success: true,
      message: "Project created successfully",
      project
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};

export const getMyProjects = async (req, res) => {
  try {
    const userId = req.user.userId;

    const projects = await Project.find({
      user: userId
    });

    return res.status(200).json({
      success: true,
      projects
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};

export const updateProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    const {
      title,
      description,
      githubUrl,
      liveUrl,
      techStack
    } = req.body;

    const userId = req.user.userId;

    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found"
      });
    }

    if (project.user.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized"
      });
    }

    if (title !== undefined) {
      project.title = title;
    }

    if (description !== undefined) {
      project.description = description;
    }

    if (githubUrl !== undefined) {
      project.githubUrl = githubUrl;
    }

    if (liveUrl !== undefined) {
      project.liveUrl = liveUrl;
    }

    if (techStack !== undefined) {
      project.techStack = techStack;
    }

    await project.save();

    return res.status(200).json({
      success: true,
      message: "Project updated successfully",
      project
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    const userId = req.user.userId;

    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found"
      });
    }

    if (project.user.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized"
      });
    }

    await Project.findByIdAndDelete(projectId);

    return res.status(200).json({
      success: true,
      message: "Project deleted successfully"
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};

export const getProjectsByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const projects = await Project.find({
      user: userId
    });

    return res.status(200).json({
      success: true,
      projects
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};