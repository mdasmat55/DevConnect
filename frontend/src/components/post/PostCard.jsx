import { MessageCircle, ThumbsUp, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import { Button, Card } from "../ui";
import { ProfileAvatar } from "../profile/ProfileAvatar";
import { formatRelativeDate } from "../../utils/date";
import { getCurrentUserId } from "../../utils/auth";

export const PostCard = ({ post, onLike, onComment, onDelete }) => {
  const [showComments, setShowComments] = useState(false);
  const [isLiking, setIsLiking] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const likeLockRef = useRef(false);

  const [comment, setComment] = useState("");

  const navigate = useNavigate();
  const currentUserId = getCurrentUserId();
  const authorName = post.user?.username || "Developer";
  const authorProfile = post.authorProfile;
  const authorId = post.user?._id || post.user;
  const isOwner = currentUserId && authorId === currentUserId;
  const authorHeadline =
    authorProfile?.headline ||
    authorProfile?.currentPosition ||
    "Developer on DevConnect";

  const handleComment = async () => {
    try {

      await api.post(
        `/posts/${post._id}/comment`,
        {
          text: comment,
        }
      );

      setComment("");
      onComment();

    } catch (error) {
      console.log(error.response?.data);
    }
  };

  const handleLike = async () => {
    if (likeLockRef.current) {
      return;
    }

    likeLockRef.current = true;
    setIsLiking(true);

    try {

      await api.post(
        `/posts/${post._id}/like`,
        {}
      );

      onLike();

    } catch (error) {
      console.log(error.response?.data);
    } finally {
      likeLockRef.current = false;
      setIsLiking(false);
    }
  };

  const handleDelete = async () => {
    if (!isOwner || isDeleting) {
      return;
    }

    const confirmed = window.confirm("Delete this post?");

    if (!confirmed) {
      return;
    }

    setIsDeleting(true);

    try {
      await api.delete(`/posts/${post._id}`);
      onDelete?.(post._id);
    } catch (error) {
      console.log(error.response?.data);
      alert(error.response?.data?.message || "Could not delete this post");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Card className="p-5 transition hover:border-[#0a66c2]/20 hover:shadow-[0_10px_24px_rgba(0,0,0,.075)]">
      <div className="flex items-start gap-3">
        <button
          className="shrink-0"
          onClick={() => navigate(`/profile/${post.user._id}`)}
          type="button"
        >
          <ProfileAvatar src={authorProfile?.avatar} name={authorName} size="md" />
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3
              className="cursor-pointer font-bold text-white hover:text-slate-300"
              onClick={() => navigate(`/profile/${post.user._id}`)}
            >
              {authorName}
            </h3>
            <span className="text-sm font-semibold text-slate-500">/</span>
            <span className="text-sm text-slate-500">{formatRelativeDate(post.createdAt)}</span>
          </div>

          <p className="mt-0.5 line-clamp-1 text-sm text-slate-500">
            {authorHeadline}
          </p>

          {post.content && (
            <p className="mt-3 whitespace-pre-wrap leading-7 text-slate-300">{post.content}</p>
          )}
        </div>
      </div>

      {post.images?.length > 0 && (
        <div className={`mt-4 grid gap-2 overflow-hidden rounded-lg border border-white/10 bg-slate-950/60 ${post.images.length === 1 ? "grid-cols-1" : post.images.length === 3 ? "grid-cols-[1.2fr_.8fr]" : "grid-cols-2"}`}>
          {post.images.map((imageUrl) => (
            <img
              key={imageUrl}
              src={imageUrl}
              alt="Post attachment"
              className={`h-45 w-full object-cover bg-slate-800 ${post.images.length === 1 ? "h-auto max-h-[520px]" : post.images.length === 3 ? "first:row-span-2" : ""}`}
            />
          ))}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-4">
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={handleLike} disabled={isLiking}>
            <ThumbsUp size={18} />
            {post.likes.length}
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setShowComments(!showComments)}>
            <MessageCircle size={18} />
            {post.comments.length}
          </Button>
        </div>

        {isOwner && (
          <Button variant="danger" size="sm" onClick={handleDelete} disabled={isDeleting}>
            <Trash2 size={16} />
            {isDeleting ? "Deleting..." : "Delete"}
          </Button>
        )}
      </div>

      {showComments && (
        <div className="mt-4 space-y-3 rounded-lg bg-slate-950/60 p-4">
          {post.comments.map((comment) => (
            <div key={comment._id} className="rounded-lg bg-slate-900 p-3 text-sm text-slate-300">
              <p>{comment.text}</p>
            </div>
          ))}

          <div className="flex gap-2 max-sm:grid">
            <input
              type="text"
              placeholder="Write a comment..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full rounded-xl border border-[#d7dce5] bg-slate-900 px-4 py-3 outline-none focus:border-[#0a66c2] focus:ring-3 focus:ring-[#0a66c2]/14"
            />

            <Button onClick={handleComment} disabled={!comment.trim()} type="button">
              Comment
            </Button>
          </div>
        </div>
      )}

    </Card>
  );
};
