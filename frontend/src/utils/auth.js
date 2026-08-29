export const getTokenPayload = () => {
  const token = localStorage.getItem('token');

  if (!token) {
    return null;
  }

  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    localStorage.removeItem('token');
    return null;
  }
};

export const getCurrentUserId = () => getTokenPayload()?.userId || null;
