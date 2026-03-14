const TOKEN_KEY = "skillbridge_token";
const USER_KEY = "skillbridge_user";

const getStoredToken = () => localStorage.getItem(TOKEN_KEY) || "";

const getStoredUser = () => {
  const raw = localStorage.getItem(USER_KEY);

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

const setAuthSession = ({ token, user }) => {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  }

  if (user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
};

const clearAuthSession = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

export { clearAuthSession, getStoredToken, getStoredUser, setAuthSession };
