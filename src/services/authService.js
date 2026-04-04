const API_PREFIX = import.meta.env.DEV ? "http://localhost:5000/api" : "/api";
const AUTH_STORAGE_KEY = "aiwellness_auth";

export async function loginUser(payload) {
  const response = await fetch(`${API_PREFIX}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
}

export async function registerUser(payload) {
  const response = await fetch(`${API_PREFIX}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }

  return data;
}

export function saveAuthSession(session) {
  if (!session?.token || !session?.user) return;
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
}

export function getAuthSession() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.token || !parsed?.user) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearAuthSession() {
  localStorage.removeItem(AUTH_STORAGE_KEY);
}

export function isAuthenticated() {
  return Boolean(getAuthSession()?.token);
}

export async function fetchDashboardSummary(range = "1w") {
  const session = getAuthSession();
  if (!session?.token) {
    throw new Error("Not authenticated");
  }

  const params = new URLSearchParams();
  if (range) {
    params.set("range", range);
  }
  const url = `${API_PREFIX}/users/dashboard-summary${params.toString() ? `?${params.toString()}` : ""}`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${session.token}`
    }
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Failed to load dashboard");
  }

  return data;
}

export async function submitStressFeatures(payload) {
  const session = getAuthSession();
  if (!session?.token) {
    throw new Error("Not authenticated");
  }

  const response = await fetch(`${API_PREFIX}/stress`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${session.token}`
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || data.error || "Failed to run stress model");
  }

  return data;
}

export async function saveStressInputs(payload) {
  const session = getAuthSession();
  if (!session?.token) {
    throw new Error("Not authenticated");
  }

  const response = await fetch(`${API_PREFIX}/stress/save`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${session.token}`
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || data.error || "Failed to save stress inputs");
  }

  return data;
}

export async function fetchUserReviews(limit = 10) {
  const session = getAuthSession();
  if (!session?.token) {
    throw new Error("Not authenticated");
  }

  const params = new URLSearchParams();
  if (limit) {
    params.set("limit", String(limit));
  }

  const response = await fetch(`${API_PREFIX}/users/reviews?${params.toString()}`, {
    headers: {
      Authorization: `Bearer ${session.token}`
    }
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Failed to load reviews");
  }

  return data;
}

export async function submitUserReview(payload) {
  const session = getAuthSession();
  if (!session?.token) {
    throw new Error("Not authenticated");
  }

  const response = await fetch(`${API_PREFIX}/users/reviews`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${session.token}`
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Failed to submit review");
  }

  return data;
}

export async function changeUserPassword(payload) {
  const session = getAuthSession();
  if (!session?.token) {
    throw new Error("Not authenticated");
  }

  const response = await fetch(`${API_PREFIX}/users/change-password`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${session.token}`
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Failed to change password");
  }

  return data;
}
