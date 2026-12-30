import { queryOptions, useQuery, useQueryClient } from "@tanstack/react-query";
import { createContext, useContext, useMemo } from "react";
import { currentUrl } from "@/lib/authReturnTo";
import { dataClient } from "@/lib/dataClient";

/**
 * Resolves the active session once per page load and caches it in QueryClient.
 * Without a configured backend (VITE_API_URL) or stored access token, this
 * immediately resolves to `{ user: null, error: null }`.
 */
export const authQuery = queryOptions({
  queryKey: ["auth", "me"],
  queryFn: async () => {
    if (!dataClient.isConfigured || !dataClient.auth.hasToken()) {
      return { user: null, error: null };
    }
    try {
      const user = await dataClient.auth.me();
      return { user: user ?? null, error: null };
    } catch (err) {
      if (err?.data?.extra_data?.reason === "user_not_registered") {
        return { user: null, error: { type: "user_not_registered", message: "Not registered" } };
      }
      if (err?.status === 401 || err?.status === 403) {
        dataClient.auth.clearToken();
        return { user: null, error: null };
      }
      throw err;
    }
  },
  staleTime: Infinity,
  retry: false,
});

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const { data, error, isPending } = useQuery(authQuery);

  const value = useMemo(
    () => ({
      user: data?.user ?? null,
      isAuthenticated: !!data?.user,
      isLoadingAuth: isPending,
      isAuthConfigured: dataClient.isConfigured,
      authError:
        data?.error ??
        (error ? { type: "unknown", message: error.message ?? "Failed to load session" } : null),
      refresh: () => queryClient.fetchQuery({ ...authQuery, staleTime: 0 }),
      logout: () => {
        queryClient.setQueryData(authQuery.queryKey, { user: null, error: null });
        dataClient.auth.logout(window.location.origin);
      },
      navigateToLogin: () => dataClient.auth.redirectToLogin(currentUrl()),
    }),
    [data, error, isPending, queryClient],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}
