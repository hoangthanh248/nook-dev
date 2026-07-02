/**
 * Session context.
 *
 * Wraps the mock auth functions in React state so any screen can read
 * `useAuth()` for the current user and re-render when it changes — the
 * same shape a real `onAuthStateChanged` listener would produce, just
 * backed by `mockApi.restoreSession()` instead of a Firebase callback.
 */
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { NookUser } from "@/types";
import * as api from "@/data/mockApi";

interface AuthContextValue {
  user: NookUser | null;
  isLoading: boolean;
  refreshUser: () => Promise<void>;
  setUser: (user: NookUser | null) => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<NookUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    api.restoreSession().then((session) => {
      if (!cancelled) {
        setUser(session?.user ?? null);
        setIsLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const refreshUser = useCallback(async () => {
    const fresh = await api.getCurrentUser();
    setUser(fresh);
  }, []);

  const logout = useCallback(async () => {
    await api.signOut();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, isLoading, refreshUser, setUser, logout }),
    [user, isLoading, refreshUser, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
