export const setAuthData = (
  token: string,
  username: string,
  userId: string
) => {
  localStorage.setItem("token", token);
  localStorage.setItem("username", username);
  localStorage.setItem("userId", userId);
};

export const getAuthToken = () => {
  return localStorage.getItem("token");
};

export const getAuthUsername = () => {
  return localStorage.getItem("username");
};

export const getAuthUserId = () => {
  return localStorage.getItem("userId");
};

export const clearAuthData = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
  localStorage.removeItem("userId");
};
