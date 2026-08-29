import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaGithub } from 'react-icons/fa';
import { SiCodeforces, SiLeetcode } from 'react-icons/si';
import { Star, Users } from 'lucide-react';

import api from '../../services/api';

/* =========================================================
   PLATFORM ROW
========================================================= */

const PlatformRow = ({ icon, label, children }) => (
  <div className="border-t border-white/10 py-5 first:border-t-0 first:pt-0">
    <div className="flex items-start gap-3">
      {/* Platform icon */}
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-lg text-slate-300">
        {icon}
      </div>

      {/* Platform content */}
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold text-white">{label}</p>

        {children}
      </div>
    </div>
  </div>
);

/* =========================================================
   NOT LINKED
========================================================= */

const NotLinked = ({ label }) => (
  <p className="mt-1 text-xs leading-5 text-slate-500">
    Add your {label} link in{' '}
    <Link
      to="/edit-profile"
      className="font-semibold text-cyan-300 transition hover:text-cyan-200 hover:underline"
    >
      profile settings
    </Link>{' '}
    to see stats here.
  </p>
);

/* =========================================================
   ERROR
========================================================= */

const StatError = ({ message }) => (
  <p className="mt-1 text-xs leading-5 text-rose-400">{message}</p>
);

/* =========================================================
   GITHUB
========================================================= */

const GithubStats = ({ data }) => {
  if (!data) {
    return <NotLinked label="GitHub" />;
  }

  if (!data.found) {
    return <StatError message={data.error || "Couldn't load GitHub stats"} />;
  }

  return (
    <a
      href={data.profileUrl}
      target="_blank"
      rel="noreferrer"
      className="group mt-2 block rounded-lg transition"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400">
        <span className="font-semibold text-slate-200 transition group-hover:text-cyan-300">
          @{data.username}
        </span>

        <span>{data.publicRepos} repos</span>

        <span className="inline-flex items-center gap-1">
          <Users size={13} />
          {data.followers}
        </span>

        {data.totalStars !== null && (
          <span className="inline-flex items-center gap-1">
            <Star size={13} />
            {data.totalStars}
          </span>
        )}
      </div>
    </a>
  );
};

/* =========================================================
   LEETCODE
========================================================= */

const LeetcodeStats = ({ data }) => {
  if (!data) {
    return <NotLinked label="LeetCode" />;
  }

  if (!data.found) {
    return <StatError message={data.error || "Couldn't load LeetCode stats"} />;
  }

  return (
    <a href={data.profileUrl} target="_blank" rel="noreferrer" className="group mt-2 block">
      {/* Main solved count */}
      <p className="text-sm font-bold text-slate-200 transition group-hover:text-cyan-300">
        {data.totalSolved} solved
      </p>

      {/* Difficulty stats */}
      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold">
        <span className="text-emerald-400">{data.easySolved} easy</span>

        <span className="text-amber-400">{data.mediumSolved} med</span>

        <span className="text-rose-400">{data.hardSolved} hard</span>
      </div>

      {/* Ranking */}
      {data.ranking && (
        <p className="mt-2 text-xs text-slate-500">Rank #{data.ranking.toLocaleString()}</p>
      )}
    </a>
  );
};

/* =========================================================
   CODEFORCES
========================================================= */

const CodeforcesStats = ({ data }) => {
  if (!data) {
    return <NotLinked label="Codeforces" />;
  }

  if (!data.found) {
    return <StatError message={data.error || "Couldn't load Codeforces stats"} />;
  }

  return (
    <a href={data.profileUrl} target="_blank" rel="noreferrer" className="group mt-2 block">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-400">
        <span className="font-semibold capitalize text-slate-200 transition group-hover:text-cyan-300">
          {data.rank || 'Unrated'}
        </span>

        <span>Rating {data.rating ?? '-'}</span>

        {data.maxRating && <span>Peak {data.maxRating}</span>}
      </div>
    </a>
  );
};

/* =========================================================
   LOADING SKELETON
========================================================= */

const CardSkeleton = () => (
  <div className="grid gap-5">
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        className="flex items-center gap-3 border-t border-white/10 py-5 first:border-t-0 first:pt-0"
      >
        <div className="h-10 w-10 shrink-0 animate-pulse rounded-xl bg-white/5" />

        <div className="flex-1">
          <div className="h-3 w-24 animate-pulse rounded bg-white/5" />

          <div className="mt-2 h-2.5 w-36 animate-pulse rounded bg-white/5" />
        </div>
      </div>
    ))}
  </div>
);

/* =========================================================
   MAIN COMPONENT
========================================================= */

export const CodingStatsCard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const fetchStats = async () => {
      try {
        const response = await api.get('/stats/coding');

        if (!cancelled) {
          setStats(response.data.stats);
        }
      } catch (error) {
        console.log(error.response?.data);

        if (!cancelled) {
          setFailed(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchStats();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="mb-5">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Coding stats</p>

        <h2 className="mt-1 text-xl font-black tracking-tight text-white">Your coding activity</h2>

        <p className="mt-1 text-xs text-slate-500">A quick look at your developer platforms.</p>
      </div>

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div>
        {loading ? (
          <CardSkeleton />
        ) : failed ? (
          <p className="rounded-xl border border-white/10 bg-white/5 p-3 text-sm leading-6 text-slate-500">
            Couldn't load your coding stats right now.
          </p>
        ) : (
          <>
            <PlatformRow icon={<FaGithub />} label="GitHub">
              <GithubStats data={stats?.github} />
            </PlatformRow>

            <PlatformRow icon={<SiLeetcode />} label="LeetCode">
              <LeetcodeStats data={stats?.leetcode} />
            </PlatformRow>

            <PlatformRow icon={<SiCodeforces />} label="Codeforces">
              <CodeforcesStats data={stats?.codeforces} />
            </PlatformRow>
          </>
        )}
      </div>
    </div>
  );
};
