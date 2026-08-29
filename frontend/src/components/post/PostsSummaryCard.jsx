import { Link } from 'react-router-dom';
import { FileText, MessageCircle, ThumbsUp } from 'lucide-react';

import { Card } from '../ui';
import { formatRelativeDate } from '../../utils/date';

const getPostPreview = (post) => {
  if (post.content?.trim()) {
    return post.content.trim();
  }

  return post.images?.length ? 'Image post' : 'Post update';
};

const getPostAge = (date) => {
  const age = formatRelativeDate(date);
  return age === 'now' ? age : `${age} ago`;
};

export const PostsSummaryCard = ({ posts = [] }) => {
  const recentPosts = posts.slice(0, 3);

  return (
    <Card className="grid gap-3.5 p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.12em] text-slate-500">
            Your posts
          </p>
          <h2 className="text-2xl font-bold text-white">{posts.length}</h2>
        </div>
        <FileText size={18} className="text-slate-500" />
      </div>

      {recentPosts.length === 0 ? (
        <p className="text-sm leading-6 text-slate-500">Your recent posts will show here.</p>
      ) : (
        <div className="grid gap-2">
          {recentPosts.map((post) => (
            <Link
              key={post._id}
              to={`/posts/${post._id}`}
              className="grid gap-1 border-t border-white/8 pt-2.5 transition hover:text-slate-200"
            >
              <p className="line-clamp-2 text-sm font-semibold text-slate-200">
                {getPostPreview(post)}
              </p>
              <span className="text-xs text-slate-500">
                {getPostAge(post.createdAt)}
                <span className="ml-2 inline-flex items-center gap-0.5">
                  <ThumbsUp size={13} /> {post.likes?.length || 0}
                </span>
                <span className="ml-2 inline-flex items-center gap-0.5">
                  <MessageCircle size={13} /> {post.comments?.length || 0}
                </span>
              </span>
            </Link>
          ))}
        </div>
      )}

      <Link
        to="/my-posts"
        className="border-t border-white/8 pt-3 text-center text-xs font-semibold text-violet-300 transition hover:text-violet-200"
      >
        View all posts
      </Link>
    </Card>
  );
};
