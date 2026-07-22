export const formatRelativeDate = (date) => {
  if (!date) {
    return "";
  }

  const now = new Date();
  const then = new Date(date);
  const seconds = Math.floor((now - then) / 1000);

  if (Number.isNaN(seconds)) {
    return "";
  }

  const intervals = [
    ["y", 31536000],
    ["mo", 2592000],
    ["w", 604800],
    ["d", 86400],
    ["h", 3600],
    ["m", 60],
  ];

  for (const [label, value] of intervals) {
    const amount = Math.floor(seconds / value);
    if (amount >= 1) {
      return `${amount}${label}`;
    }
  }

  return "now";
};
