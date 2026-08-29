// Helpers to pull a platform username/handle out of whatever the user
// pasted into their profile (a full URL, a partial URL, or just the
// username itself), and to fetch a small stats summary from each
// platform's public API.

const lastPathSegment = (value) => {
  if (!value) return null;

  const trimmed = value.trim().replace(/\/+$/, "");
  if (!trimmed) return null;

  const withoutQuery = trimmed.split("?")[0].split("#")[0];
  const segments = withoutQuery.split("/").filter(Boolean);

  return segments.length ? segments[segments.length - 1] : null;
};

export const extractGithubUsername = (value) => lastPathSegment(value);

export const extractLeetcodeUsername = (value) => {
  if (!value) return null;
  // Handles both the old (leetcode.com/username) and new
  // (leetcode.com/u/username) profile URL formats.
  const trimmed = value.trim().replace(/\/+$/, "");
  const withoutQuery = trimmed.split("?")[0].split("#")[0];
  const segments = withoutQuery.split("/").filter(Boolean);
  if (!segments.length) return null;
  return segments[segments.length - 1] === "u"
    ? null
    : segments[segments.length - 1];
};

export const extractCodeforcesHandle = (value) => lastPathSegment(value);

const fetchWithTimeout = async (url, options = {}, timeoutMs = 8000) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
};

export const fetchGithubStats = async (username) => {
  try {
    const res = await fetchWithTimeout(`https://api.github.com/users/${username}`, {
      headers: {
        "User-Agent": "DevConnect-App",
        Accept: "application/vnd.github+json",
      },
    });

    if (res.status === 404) {
      return { linked: true, found: false, username, error: "GitHub user not found" };
    }

    if (res.status === 403) {
      return { linked: true, found: false, username, error: "GitHub rate limit reached, try again shortly" };
    }

    if (!res.ok) {
      return { linked: true, found: false, username, error: "GitHub lookup failed" };
    }

    const data = await res.json();

    // Best-effort star count from the user's first 100 repos (sorted by
    // recent activity). Skipped silently if it fails - not critical.
    let totalStars = null;
    try {
      const reposRes = await fetchWithTimeout(
        `https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`,
        { headers: { "User-Agent": "DevConnect-App", Accept: "application/vnd.github+json" } }
      );
      if (reposRes.ok) {
        const repos = await reposRes.json();
        totalStars = repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);
      }
    } catch {
      // ignore - stars are a nice-to-have
    }

    return {
      linked: true,
      found: true,
      username: data.login,
      name: data.name,
      avatarUrl: data.avatar_url,
      publicRepos: data.public_repos,
      followers: data.followers,
      following: data.following,
      totalStars,
      profileUrl: data.html_url,
    };
  } catch (error) {
    return { linked: true, found: false, username, error: "GitHub lookup failed" };
  }
};

export const fetchLeetcodeStats = async (username) => {
  const query = `
    query userProfile($username: String!) {
      matchedUser(username: $username) {
        username
        profile {
          ranking
        }
        submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
    }
  `;

  try {
    const res = await fetchWithTimeout("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
      },
      body: JSON.stringify({ query, variables: { username } }),
    });

    if (!res.ok) {
      return { linked: true, found: false, username, error: "LeetCode lookup failed" };
    }

    const { data } = await res.json();
    const matchedUser = data?.matchedUser;

    if (!matchedUser) {
      return { linked: true, found: false, username, error: "LeetCode user not found" };
    }

    const counts = Object.fromEntries(
      (matchedUser.submitStatsGlobal?.acSubmissionNum || []).map((entry) => [
        entry.difficulty,
        entry.count,
      ])
    );

    return {
      linked: true,
      found: true,
      username: matchedUser.username,
      ranking: matchedUser.profile?.ranking ?? null,
      totalSolved: counts.All ?? 0,
      easySolved: counts.Easy ?? 0,
      mediumSolved: counts.Medium ?? 0,
      hardSolved: counts.Hard ?? 0,
      profileUrl: `https://leetcode.com/${matchedUser.username}`,
    };
  } catch (error) {
    return { linked: true, found: false, username, error: "LeetCode lookup failed" };
  }
};

export const fetchCodeforcesStats = async (handle) => {
  try {
    const res = await fetchWithTimeout(
      `https://codeforces.com/api/user.info?handles=${encodeURIComponent(handle)}`
    );

    if (!res.ok) {
      return { linked: true, found: false, handle, error: "Codeforces lookup failed" };
    }

    const data = await res.json();

    if (data.status !== "OK" || !data.result?.length) {
      return { linked: true, found: false, handle, error: "Codeforces user not found" };
    }

    const user = data.result[0];

    return {
      linked: true,
      found: true,
      handle: user.handle,
      rating: user.rating ?? null,
      maxRating: user.maxRating ?? null,
      rank: user.rank ?? null,
      maxRank: user.maxRank ?? null,
      profileUrl: `https://codeforces.com/profile/${user.handle}`,
    };
  } catch (error) {
    return { linked: true, found: false, handle, error: "Codeforces lookup failed" };
  }
};
