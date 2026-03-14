import { clearAuthSession, getStoredToken, setAuthSession } from "@/lib/auth";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

class ApiError extends Error {
  constructor(message, status, payload) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.payload = payload;
  }
}

const request = async (path, options = {}) => {
  const token = getStoredToken();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const text = await response.text();
  let payload = null;

  try {
    payload = text ? JSON.parse(text) : null;
  } catch {
    payload = { message: text || "Unexpected response format." };
  }

  if (!response.ok) {
    if (response.status === 401) {
      clearAuthSession();
    }

    throw new ApiError(payload?.message || "Request failed.", response.status, payload);
  }

  return payload;
};

const api = {
  register: async (data) => {
    const payload = await request("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });

    if (payload?.token && payload?.user) {
      setAuthSession({ token: payload.token, user: payload.user });
    }

    return payload;
  },

  login: async (data) => {
    const payload = await request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    });

    if (payload?.token && payload?.user) {
      setAuthSession({ token: payload.token, user: payload.user });
    }

    return payload;
  },

  getMyProfile: () => request("/api/profile/me"),

  editProfile: (data) =>
    request("/api/profile/edit", {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  getSkills: (params = {}) => {
    const query = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        query.set(key, String(value));
      }
    });

    const suffix = query.toString() ? `?${query.toString()}` : "";
    return request(`/api/skills${suffix}`);
  },

  getSkillById: (skillId) => request(`/api/skills/${skillId}`),

  getFeaturedMentors: (params = {}) => {
    const query = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        query.set(key, String(value));
      }
    });

    const suffix = query.toString() ? `?${query.toString()}` : "";
    return request(`/api/skills/featured/mentors${suffix}`);
  },

  getTestimonials: (params = {}) => {
    const query = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        query.set(key, String(value));
      }
    });

    const suffix = query.toString() ? `?${query.toString()}` : "";
    return request(`/api/testimonials${suffix}`);
  },

  createTestimonial: (data) =>
    request("/api/testimonials", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getPublicProfile: (userId) => request(`/api/profile/public/${userId}`),

  createSkill: (data) =>
    request("/api/skills/create", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getSessions: (params = {}) => {
    const query = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        query.set(key, String(value));
      }
    });

    const suffix = query.toString() ? `?${query.toString()}` : "";
    return request(`/api/sessions${suffix}`);
  },

  createSession: (data) =>
    request("/api/sessions/create", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  updateSessionStatus: (sessionId, status) =>
    request(`/api/sessions/${sessionId}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),

  getDashboardOverview: () => request("/api/dashboard/overview"),

  getLeaderboard: () => request("/api/dashboard/leaderboard"),

  getCommunityPosts: (params = {}) => {
    const query = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        query.set(key, String(value));
      }
    });

    const suffix = query.toString() ? `?${query.toString()}` : "";
    return request(`/api/community/posts${suffix}`);
  },

  createCommunityPost: (text) =>
    request("/api/community/posts", {
      method: "POST",
      body: JSON.stringify({ text }),
    }),

  getNotifications: (params = {}) => {
    const query = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        query.set(key, String(value));
      }
    });

    const suffix = query.toString() ? `?${query.toString()}` : "";
    return request(`/api/notifications${suffix}`);
  },

  markNotificationRead: (notificationId) =>
    request(`/api/notifications/${notificationId}/read`, {
      method: "PATCH",
    }),

  markAllNotificationsRead: () =>
    request("/api/notifications/read-all", {
      method: "PATCH",
    }),
};

export { ApiError, api };
