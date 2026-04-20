const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

const request = async (path, { method = "GET", body, token } = {}) => {
  const headers = {
    Accept: "application/json",
  };

  if (body) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
};

export const authApi = {
  signup: (payload) => request("/auth/signup", { method: "POST", body: payload }),
  login: (payload) => request("/auth/login", { method: "POST", body: payload }),
  google: (credential) => request("/auth/google", { method: "POST", body: { credential } }),
};

export const userApi = {
  getProfile: (token) => request("/user", { token }),
  selectSkill: (token, skillId) =>
    request("/user/select-skill", { method: "POST", token, body: { skillId } }),
  completeTask: (token) => request("/user/complete-task", { method: "POST", token }),
  convertCredits: (token, creditsToConvert) =>
    request("/user/convert-credits", {
      method: "POST",
      token,
      body: { creditsToConvert },
    }),
  buyACoins: (token, amount) =>
    request("/user/buy-acoins", {
      method: "POST",
      token,
      body: { amount },
    }),
};

export const leaderboardApi = {
  global: () => request("/leaderboard/global"),
  bySkill: (skillId) => request(`/leaderboard/${skillId}`),
};
