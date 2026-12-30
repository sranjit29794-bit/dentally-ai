/**
 * Independent data and auth client for Cedarline.
 *
 * Replaces @base44/sdk so the app has zero runtime dependency on Base44.
 * Configure a REST backend via VITE_API_URL (see .env.example).
 * When VITE_API_URL is not set, auth checks safely resolve to signed-out
 * and entity calls throw a descriptive BackendNotConfiguredError rather
 * than faking data or authentication.
 */

const TOKEN_STORAGE_KEY = "cedarline_access_token";
const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

export const isBackendConfigured = Boolean(API_URL);

export class BackendNotConfiguredError extends Error {
  constructor(action = "perform this action") {
    super(`Backend API is not configured. Set VITE_API_URL to ${action}.`);
    this.name = "BackendNotConfiguredError";
    this.code = "BACKEND_NOT_CONFIGURED";
  }
}

const isBrowser = typeof window !== "undefined";

function readToken() {
  if (!isBrowser) return null;
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch (err) {
    if (err?.name === "SecurityError") return null;
    throw err;
  }
}

function writeToken(token) {
  if (!isBrowser) return;
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch (err) {
    if (err?.name !== "SecurityError") throw err;
  }
}

/**
 * Performs an authenticated JSON request against the configured backend API.
 * Throws BackendNotConfiguredError if VITE_API_URL is missing.
 */
async function apiRequest(path, options = {}) {
  if (!isBackendConfigured) {
    throw new BackendNotConfiguredError("connect to a backend service");
  }

  const token = readToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const message = data?.error?.message || data?.message || data?.detail || `Request failed (${response.status})`;
    const error = new Error(message);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

function createEntityClient(entityName) {
  const basePath = `/entities/${encodeURIComponent(entityName)}`;
  return {
    get: (id) => apiRequest(`${basePath}/${encodeURIComponent(id)}`),
    filter: (query = {}) => {
      const params = new URLSearchParams();
      for (const [key, value] of Object.entries(query || {})) {
        if (value !== undefined && value !== null && value !== "") {
          params.set(key, String(value));
        }
      }
      const qs = params.toString();
      return apiRequest(qs ? `${basePath}?${qs}` : basePath);
    },
    create: (payload) =>
      apiRequest(basePath, {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    update: (id, payload) =>
      apiRequest(`${basePath}/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      }),
    remove: (id) =>
      apiRequest(`${basePath}/${encodeURIComponent(id)}`, {
        method: "DELETE",
      }),
    bulkCreate: (items) =>
      apiRequest(`${basePath}/bulk`, {
        method: "POST",
        body: JSON.stringify({ items }),
      }),
    bulkUpdate: (items) =>
      apiRequest(`${basePath}/bulk`, {
        method: "PATCH",
        body: JSON.stringify({ items }),
      }),
  };
}

const entities = new Proxy(
  {},
  {
    get(_target, entityName) {
      if (typeof entityName !== "string") return undefined;
      return createEntityClient(entityName);
    },
  },
);

const auth = {
  isConfigured: isBackendConfigured,
  hasToken: () => Boolean(readToken()),
  getToken: () => readToken(),
  setToken: (token) => writeToken(token),
  clearToken: () => writeToken(null),
  me: async () => {
    if (!isBackendConfigured || !readToken()) return null;
    return apiRequest("/auth/me");
  },
  login: async (email, password) => {
    const result = await apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    if (result?.access_token) writeToken(result.access_token);
    return result;
  },
  register: async (payload) => {
    return apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  requestPasswordReset: async (email) => {
    return apiRequest("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
  },
  resetPassword: async (token, password) => {
    return apiRequest("/auth/reset-password", {
      method: "POST",
      body: JSON.stringify({ token, password }),
    });
  },
  logout: (redirectUrl) => {
    writeToken(null);
    if (isBrowser && redirectUrl) {
      window.location.href = redirectUrl;
    }
  },
  redirectToLogin: (returnTo) => {
    if (!isBrowser) return;
    const url = new URL("/login", window.location.origin);
    if (returnTo) url.searchParams.set("returnTo", returnTo);
    window.location.href = url.toString();
  },
};

export const dataClient = {
  isConfigured: isBackendConfigured,
  apiUrl: API_URL,
  auth,
  entities,
};
