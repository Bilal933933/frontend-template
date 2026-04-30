import { useEffect } from "react";
import type { ReactNode } from "react";
import { authClient } from "@workspace/api-client";
import { useAuthStore } from "@workspace/store";

// ─── Props ────────────────────────────────────────────────────────────────────

interface AuthProviderProps {
  children: ReactNode;
}

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AuthProvider({ children }: AuthProviderProps) {
  const setStatus = useAuthStore((state) => state.setStatus);
  const setAccessToken = useAuthStore((state) => state.setAccessToken);
  const logout = useAuthStore((state) => state.logout);
  const refreshToken = useAuthStore((state) => state.refreshToken);

  useEffect(() => {
    const validateSession = async () => {
      // If we don't have a refresh token, we're explicitly unauthenticated
      if (!refreshToken) {
        setStatus("unauthenticated");
        return;
      }

      // Instead of relying on a blank slate loading state, let the persisted state
      // (from Zustand persist) be the default. We validate the session in the background.
      try {
        const response = await authClient.getMe(refreshToken);
        setAccessToken(response.accessToken);
        setStatus("authenticated");
      } catch {
        logout();
      }
    };

    validateSession();
  }, [refreshToken, setStatus, setAccessToken, logout]);

  return <>{children}</>;
}
