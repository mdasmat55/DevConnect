import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';

import api from '../services/api';
import { PostCard } from '../components/post/PostCard';
import { Button, EmptyState, PageHeader } from '../components/ui';
import { getCurrentUserId } from '../utils/auth';

export const MyPosts = () => {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();
  const currentUserId = getCurrentUserId();

  const fetchMyPosts = useCallback(async () => {
    if (!currentUserId) {
      return;
    }

    try {
      const response = await api.get(`/posts/user/${currentUserId}`);
      setPosts(response.data.posts);
    } catch (error) {
      console.log(error.response?.data);
    }
  }, [currentUserId]);

  useEffect(() => {
    fetchMyPosts();
  }, [fetchMyPosts]);

  return (
    <div>
      <PageHeader
        eyebrow="Post archive"
        title="Your posts"
        description="Review, open, and manage the updates you have shared."
        actions={
          <Button onClick={() => navigate('/')}>
            <Plus size={17} /> Create post
          </Button>
        }
      />

      <div className="grid gap-4">
        {posts.length === 0 ? (
          <EmptyState
            title="No posts yet"
            description="Posts you create from the feed will appear here."
          />
        ) : (
          posts.map((post) => (
            <PostCard
              key={post._id}
              post={post}
              onLike={fetchMyPosts}
              onComment={fetchMyPosts}
              onDelete={fetchMyPosts}
            />
          ))
        )}
      </div>
    </div>
  );
};
