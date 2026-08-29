import { Profile } from "../models/profile.js";
import {
  extractGithubUsername,
  extractLeetcodeUsername,
  extractCodeforcesHandle,
  fetchGithubStats,
  fetchLeetcodeStats,
  fetchCodeforcesStats,
} from "../utils/codingStats.js";

// Simple in-memory cache so a page full of re-renders (or a flaky
// network) doesn't hammer GitHub/LeetCode/Codeforces on every load.
// Fine for a single-instance deployment; swap for Redis if you scale
// to multiple backend instances.
const CACHE_TTL_MS = 10 * 60 * 1000;
const statsCache = new Map();

export const getCodingStats = async (req, res) => {
  try {
    const userId = req.user.userId;

    const cached = statsCache.get(userId);
    if (cached && cached.expiresAt > Date.now()) {
      return res.status(200).json({ success: true, stats: cached.data });
    }

    const profile = await Profile.findOne({ user: userId });
    const socialLinks = profile?.socialLinks || {};

    const githubUsername = extractGithubUsername(socialLinks.github);
    const leetcodeUsername = extractLeetcodeUsername(socialLinks.leetcode);
    const codeforcesHandle = extractCodeforcesHandle(socialLinks.codeforces);

    const [github, leetcode, codeforces] = await Promise.all([
      githubUsername ? fetchGithubStats(githubUsername) : Promise.resolve(null),
      leetcodeUsername ? fetchLeetcodeStats(leetcodeUsername) : Promise.resolve(null),
      codeforcesHandle ? fetchCodeforcesStats(codeforcesHandle) : Promise.resolve(null),
    ]);

    const stats = { github, leetcode, codeforces };

    statsCache.set(userId, { data: stats, expiresAt: Date.now() + CACHE_TTL_MS });

    return res.status(200).json({ success: true, stats });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
