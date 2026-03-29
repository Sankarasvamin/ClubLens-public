"use client";

import {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "clublens_mock_user";

export interface MockUser {
  id: string;
  nickname: string;
  embedding?: number[] | null;
}

interface AuthContextType {
  user: MockUser | null;
  loading: boolean;
  signIn: (nickname: string) => void;
  signOut: () => void;
  setEmbedding: (embedding: number[]) => void;
  hasEmbedding: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function createMockUser(nickname: string): MockUser {
  const trimmedNickname = nickname.trim() || "新同学";
  const id =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `mock-${Date.now()}`;

  return {
    id,
    nickname: trimmedNickname,
    embedding: null,
  };
}

function readStoredUser(): MockUser | null {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as MockUser;
    if (!parsed?.id || !parsed?.nickname) {
      return null;
    }

    return {
      id: parsed.id,
      nickname: parsed.nickname,
      embedding: Array.isArray(parsed.embedding) ? parsed.embedding : null,
    };
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(readStoredUser());
    setLoading(false);
  }, []);

  const signIn = useCallback((nickname: string) => {
    const nextUser = createMockUser(nickname);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    setUser(nextUser);
  }, []);

  const signOut = useCallback(() => {
    window.localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  const setEmbedding = useCallback((embedding: number[]) => {
    setUser((previous) => {
      if (!previous) {
        return previous;
      }

      const updated: MockUser = {
        ...previous,
        embedding,
      };

      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const hasEmbedding = useMemo(() => {
    return !!(user?.embedding && user.embedding.length > 0);
  }, [user?.embedding]);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      loading,
      signIn,
      signOut,
      setEmbedding,
      hasEmbedding,
    }),
    [hasEmbedding, loading, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth 必须在 AuthProvider 内使用。");
  }
  return context;
}
