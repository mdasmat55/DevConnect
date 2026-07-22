import { useCallback, useEffect, useState } from "react";
import api from "../services/api";
import { PostCard } from "../components/post/PostCard";
import { CreatePost } from "../components/post/CreatePost";
import { Search } from "./Search";
import { Card, EmptyState } from "../components/ui";
import { ProfileSummaryCard } from "../components/profile/ProfileSummaryCard";
import { PostsSummaryCard } from "../components/post/PostsSummaryCard";
import { getCurrentUserId } from "../utils/auth";

export const Home = () => {
  const [posts, setPosts] = useState([]);
  const [profile, setProfile] = useState(null);
  const [myPosts, setMyPosts] = useState([]);
  const currentUserId = getCurrentUserId();

  const fetchPosts = async () => {
    try {
      const response = await api.get("/posts");
      setPosts(response.data.posts);
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  const fetchMyPosts = useCallback(async () => {
    if (!currentUserId) {
      return;
    }

    try {
      const response = await api.get(`/posts/user/${currentUserId}`);
      setMyPosts(response.data.posts);
    } catch (error) {
      console.log(error.response?.data);
    }
  }, [currentUserId]);

  useEffect(() => {
    fetchPosts();
    fetchMyPosts();

    const fetchProfile = async () => {
      try {
        const response = await api.get("/profile/me");
        setProfile(response.data.profile);
      } catch (error) {
        console.log(error.response?.data);
      }
    };

    fetchProfile();
  }, [fetchMyPosts]);

  return (
    <div className="grid lg:grid-cols-[280px_minmax(0,1fr)_280px]">
      <aside className="hidden lg:flex lg:sticky lg:top-24 lg:h-[calc(100vh-6rem)] flex-col gap-4 lg:pr-6 pt-8 md:pt-2">
        <ProfileSummaryCard profile={profile} />
        <PostsSummaryCard posts={myPosts} />
      </aside>

      <div className="grid gap-4 lg:px-6 pt-8 md:pt-10 lg:border-l lg:border-white/10 lg:border-r">
        <Search />

        <CreatePost onPostCreated={fetchPosts} />

        <div className="flex items-center justify-between px-1">
          <h2 className="text-sm font-semibold text-slate-400">Latest from builders</h2>
        </div>

        {posts.length === 0 ? (
          <EmptyState
            title="No posts yet"
            description="When developers publish updates, they will appear in your feed."
          />
        ) : (
          posts.map((post) => (
            <PostCard
              key={post._id}
              post={post}
              onLike={fetchPosts}
              onComment={fetchPosts}
              onDelete={() => {
                fetchPosts();
                fetchMyPosts();
              }}
            />
          ))
        )}
      </div>

      <aside className="hidden lg:flex lg:h-[calc(100vh-6rem)] lg:sticky lg:top-24 lg:pl-6 pt-8 md:pt-2">
        <Card className="flex h-full w-full flex-col p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Coding stats</p>
          <p className="mt-2 text-sm text-slate-500">
            Your GitHub, LeetCode, and Codeforces stats will show here.
          </p>
        </Card>
      </aside>
    </div>
  );
};
