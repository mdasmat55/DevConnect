export const ProfileAvatar = ({ src, name = 'User', size = 'md', className = '' }) => {
  const sizes = {
    sm: 'h-10 w-10 text-sm',
    md: 'h-14 w-14 text-lg',
    lg: 'h-24 w-24 text-3xl',
    xl: 'h-32 w-32 text-4xl',
  };

  const initial = name?.slice(0, 1).toUpperCase() || 'U';

  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-slate-800 font-bold text-slate-200 ${sizes[size]} ${className}`}
    >
      {src ? (
        <img className="h-full w-full object-cover" src={src} alt={`${name} profile`} />
      ) : (
        <span>{initial}</span>
      )}
    </div>
  );
};
