import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import { MessageCircle, Trash2 } from "lucide-react";
import { Button, Card, EmptyState, PageHeader } from "../components/ui";
import { ProfileAvatar } from "../components/profile/ProfileAvatar";
import { formatRelativeDate } from "../utils/date";
import { getCurrentUserId } from "../utils/auth";

export const SinglePost = () => {
  const [post, setPost] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { postId } = useParams();
  const navigate = useNavigate();
  const currentUserId = getCurrentUserId();

  const fetchPost = useCallback(async () => {
    try {
      const response = await api.get(`/posts/${postId}`);

      setPost(response.data.post);
    } catch (error) {
      console.log(error.response?.data);
    }
  }, [postId]);

  useEffect(() => {
    fetchPost();
  }, [fetchPost]);

  const handleDelete = async () => {
    if (isDeleting || !post) {
      return;
    }

    const confirmed = window.confirm("Delete this post?");

    if (!confirmed) {
      return;
    }

    setIsDeleting(true);

    try {
      await api.delete(`/posts/${post._id}`);
      navigate("/");
    } catch (error) {
      console.log(error.response?.data);
      alert(error.response?.data?.message || "Could not delete this post");
      setIsDeleting(false);
    }
  };

  if (!post) {
    return <EmptyState title="Loading post" description="Fetching this discussion." />;
  }

  const isOwner = currentUserId && post.user?._id === currentUserId;

  return (
    <div>
      <PageHeader
        eyebrow="Discussion"
        title="Post"
        description={`Shared by ${post.user.username}`}
        actions={
          isOwner && (
            <Button variant="danger" onClick={handleDelete} disabled={isDeleting}>
              <Trash2 size={17} />
              {isDeleting ? "Deleting..." : "Delete post"}
            </Button>
          )
        }
      />

      <Card className="p-6">
        <div className="flex items-start gap-3">
          <ProfileAvatar
            src={post.authorProfile?.avatar}
            name={post.user.username}
            size="md"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-extrabold text-white">{post.user.username}</h3>
              <span className="text-sm font-semibold text-slate-500">/</span>
              <span className="text-sm text-slate-500">{formatRelativeDate(post.createdAt)}</span>
            </div>
            <p className="mt-0.5 text-sm text-slate-500">
              {post.authorProfile?.headline ||
                post.authorProfile?.currentPosition ||
                "Developer on DevConnect"}
            </p>
          </div>
        </div>

        {post.content && (
          <p className="mt-4 whitespace-pre-wrap leading-7 text-slate-300">{post.content}</p>
        )}

        {post.images?.length > 0 && (
          <div className={`mt-4 grid gap-2 overflow-hidden rounded-lg border border-white/10 bg-slate-950/60 ${post.images.length === 1 ? "grid-cols-1" : post.images.length === 3 ? "grid-cols-[1.2fr_.8fr]" : "grid-cols-2"}`}>
            {post.images.map((imageUrl) => (
              <img
                key={imageUrl}
                src={imageUrl}
                alt="Post attachment"
                className={`h-45 w-full object-cover bg-slate-800 ${post.images.length === 1 ? "h-auto max-h-130" : post.images.length === 3 ? "first:row-span-2" : ""}`}
              />
            ))}
          </div>
        )}

        <p className="mt-4 text-sm font-semibold text-slate-500">
          {post.likes.length} likes
        </p>
      </Card>

      <h3 className="mt-6 text-xl font-black text-white">Comments</h3>

      {post.comments.length === 0 ? (
        <EmptyState icon={MessageCircle} title="No comments yet" description="Comments on this post will appear here." />
      ) : (
        <div className="mt-3 grid gap-4">
          {post.comments.map((comment) => (
            <Card key={comment._id} className="p-4">
              <strong className="text-white">{comment.user.username}</strong>
              <p className="mt-2 text-slate-500">{comment.text}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
