import { Profile } from "../models/profile.js";
import { uploadToCloudinary } from "../config/cloudinaryUpload.js";

const parseJsonField = (value, fallback) => {
  if (value === undefined) {
    return fallback;
  }

  if (typeof value !== "string") {
    return value;
  }

  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
};

const normalizeSkills = (skills = []) => {
  if (!Array.isArray(skills)) {
    return [];
  }

  return skills
    .flatMap((skill) => String(skill).split(","))
    .map((skill) => skill.trim())
    .filter(Boolean);
};

export const getUserProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({
      user: req.params.id,
    }).populate("user", "username email");

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      profile,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const createProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const { headline, bio, location, currentPosition } = req.body;

    const skills = normalizeSkills(parseJsonField(req.body.skills, []));

    const socialLinks = parseJsonField(req.body.socialLinks, {});

    const avatarFile = req.files?.avatar?.[0];
    const coverImageFile = req.files?.coverImage?.[0];

    const avatar = avatarFile
      ? (await uploadToCloudinary(avatarFile.buffer, "devconnect/avatars"))
          .secure_url
      : "";

    const coverImage = coverImageFile
      ? (await uploadToCloudinary(coverImageFile.buffer, "devconnect/covers"))
          .secure_url
      : "";

    const existingProfile = await Profile.findOne({
      user: userId,
    });

    if (existingProfile) {
      return res.status(400).json({
        success: false,
        message: "Profile already exists",
      });
    }

    const profile = new Profile({
      user: userId,
      headline,
      bio,
      skills,
      location,
      currentPosition,
      socialLinks,
      avatar,
      coverImage,
    });

    await profile.save();

    return res.status(201).json({
      success: true,
      message: "Profile created successfully",
      profile,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { headline, bio, skills, location, currentPosition, socialLinks } =
      req.body || {};

    const avatarFile = req.files?.avatar?.[0];
    const coverImageFile = req.files?.coverImage?.[0];

    const avatar = avatarFile
      ? (await uploadToCloudinary(avatarFile.buffer, "devconnect/avatars"))
          .secure_url
      : undefined;

    const coverImage = coverImageFile
      ? (await uploadToCloudinary(coverImageFile.buffer, "devconnect/covers"))
          .secure_url
      : undefined;

    const userId = req.user.userId;

    const profile = await Profile.findOne({
      user: userId,
    });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    const updates = {
      headline,
      bio,
      skills:
        skills === undefined
          ? undefined
          : normalizeSkills(parseJsonField(skills, [])),
      location,
      currentPosition,
      avatar,
      coverImage,
      socialLinks: parseJsonField(socialLinks, undefined),
    };

    Object.keys(updates).forEach((key) => {
      if (updates[key] !== undefined) {
        profile[key] = updates[key];
      }
    });

    await profile.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      profile,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const getMyProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const profile = await Profile.findOne({
      user: userId,
    }).populate("user", "username email");

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      profile,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const getProfileByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const profile = await Profile.findOne({
      user: userId,
    }).populate("user", "username");

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      profile,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const searchUsers = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        message: "Search query is required",
      });
    }

    const profiles = await Profile.find().populate("user", "username");

    const filteredProfiles = profiles.filter((profile) => {
      const username = profile.user?.username?.toLowerCase() || "";

      const headline = profile.headline?.toLowerCase() || "";

      const skills = normalizeSkills(profile.skills).map((skill) =>
        skill.toLowerCase(),
      );

      const searchTerm = q.toLowerCase();

      return (
        username.includes(searchTerm) ||
        headline.includes(searchTerm) ||
        skills.some((skill) => skill.includes(searchTerm))
      );
    });

    return res.status(200).json({
      success: true,
      profiles: filteredProfiles,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
