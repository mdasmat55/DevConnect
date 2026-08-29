import { useEffect, useRef, useState } from 'react';
import api from '../../services/api';
import { Button, Card } from '../ui';
import { Image, Send, X } from 'lucide-react';

export const CreatePost = ({ onPostCreated }) => {
  const [content, setContent] = useState('');
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef(null);
  const submitLockRef = useRef(false);
  const previewsRef = useRef([]);

  useEffect(() => {
    return () => {
      previewsRef.current.forEach((preview) => URL.revokeObjectURL(preview));
    };
  }, []);

  const handleImageChange = (event) => {
    const files = Array.from(event.target.files || []).slice(0, 4);
    const nextPreviews = files.map((file) => URL.createObjectURL(file));

    previewsRef.current.forEach((preview) => URL.revokeObjectURL(preview));
    setImages(files);
    setPreviews(nextPreviews);
    previewsRef.current = nextPreviews;
  };

  const removeImage = (indexToRemove) => {
    URL.revokeObjectURL(previewsRef.current[indexToRemove]);
    setImages((currentImages) => currentImages.filter((_, index) => index !== indexToRemove));
    const nextPreviews = previewsRef.current.filter((_, index) => index !== indexToRemove);
    setPreviews(nextPreviews);
    previewsRef.current = nextPreviews;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitLockRef.current || (!content.trim() && images.length === 0)) {
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('content', content);

      images.forEach((image) => {
        formData.append('postImages', image);
      });

      const response = await api.post('/posts', formData);

      console.log(response.data);

      setContent('');
      setImages([]);
      setPreviews([]);
      previewsRef.current.forEach((preview) => URL.revokeObjectURL(preview));
      previewsRef.current = [];
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

      onPostCreated();
    } catch (error) {
      console.log(error.response?.data);
    } finally {
      submitLockRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="p-5">
      <form onSubmit={handleSubmit}>
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-300">
            <Send size={17} />
          </div>
          <div>
            <p className="text-sm font-bold text-white">Share a build update</p>
            <p className="text-xs text-slate-500">
              A win, a lesson, or something you are working on.
            </p>
          </div>
        </div>

        <textarea
          placeholder="What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="4"
          className="w-full resize-none rounded-xl border border-white/8 bg-slate-950/55 px-4 py-3 text-slate-200 outline-none placeholder:text-slate-600 focus:border-violet-400/60 focus:ring-4 focus:ring-violet-500/10"
        />

        {previews.length > 0 && (
          <div className="mt-3 grid grid-cols-2 gap-3">
            {previews.map((preview, index) => (
              <div
                key={preview}
                className="relative overflow-hidden rounded-lg border border-white/10"
              >
                <img src={preview} alt="Post upload preview" className="h-40 w-full object-cover" />
                <button
                  type="button"
                  className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/80 text-white"
                  onClick={() => removeImage(index)}
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/8 pt-4">
          <label className="inline-flex min-h-[34px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-bold text-slate-300 transition hover:border-slate-500 hover:bg-white/10">
            <Image size={17} />
            Add image
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleImageChange}
            />
          </label>

          <Button type="submit" disabled={isSubmitting || (!content.trim() && images.length === 0)}>
            {isSubmitting ? 'Posting...' : 'Post'}
          </Button>
        </div>
      </form>
    </Card>
  );
};
