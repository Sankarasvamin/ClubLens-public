"use client";

import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";

import GlassCard from "../GlassCard";
import { useAuth } from "../../contexts/AuthContext";

export default function RequireAuth({ children }: { children: ReactNode }) {
  const location = useLocation();
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <GlassCard className="mx-auto max-w-2xl px-6 py-12 text-center" category="auth">
        <p className="text-[11px] uppercase tracking-[0.24em] text-brand-gold/78">Auth Loading</p>
        <p className="mt-4 text-sm leading-7 text-white/60">正在校准登录态与个人档案…</p>
      </GlassCard>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace state={{ from: location }} />;
  }

  return children;
}
