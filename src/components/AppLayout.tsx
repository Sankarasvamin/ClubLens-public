"use client";

import { motion } from "framer-motion";
import { Bell, Search } from "lucide-react";
import type { ReactNode } from "react";
import { Outlet } from "react-router";

import {
  adminNavigation,
  studentNavigation,
  type AppRole,
} from "../lib/navigation";
import GlassCard from "./GlassCard";
import { BottomNavigation, NavigationLink } from "./Navigation";

type AppLayoutProps = {
  role?: AppRole;
  title?: string;
  subtitle?: string;
  children?: ReactNode;
};

function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

const subtleGradientBorder =
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:p-[0.5px] before:[background:linear-gradient(135deg,rgba(255,255,255,0.22),rgba(255,255,255,0.08),rgba(212,175,55,0.16))] before:[mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[mask-composite:exclude] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor]";

export function AppLayout({
  role = "student",
  title = "ClubLens",
  subtitle = "Discover the right campus club with profile-aware matching.",
  children,
}: AppLayoutProps) {
  const navigation = role === "club_admin" ? adminNavigation : studentNavigation;

  return (
    <div className="min-h-screen bg-brand-black bg-club-aurora text-white">
      <div className="mx-auto flex min-h-screen max-w-7xl gap-6 px-4 pb-28 pt-6 md:px-6 md:pb-8">
        {role === "club_admin" ? (
          <aside className="hidden w-72 shrink-0 lg:block">
            <GlassCard className="sticky top-6 p-5">
              <div className="mb-8">
                <p className="text-xs uppercase tracking-[0.36em] text-brand-gold/80">ClubLens</p>
                <h1 className="mt-3 text-2xl font-semibold text-white">{title}</h1>
                <p className="mt-2 text-sm leading-6 text-white/62">{subtitle}</p>
              </div>

              <nav className="space-y-3">
                {navigation.map((item) => (
                  <NavigationLink key={item.href} item={item} />
                ))}
              </nav>
            </GlassCard>
          </aside>
        ) : null}

        <main className="min-w-0 flex-1 pb-32">
          <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-brand-gold/80">
                {role === "club_admin" ? "Admin Workspace" : "Student Space"}
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">{title}</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/62">{subtitle}</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                className={cn(
                  "relative inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border-[0.5px] border-white/10",
                  "bg-white/[0.06] text-white/72 backdrop-blur-md transition hover:text-white",
                  subtleGradientBorder,
                )}
              >
                <Search className="relative z-10 h-4 w-4" />
              </button>
              <button
                type="button"
                className={cn(
                  "relative inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border-[0.5px] border-white/10",
                  "bg-white/[0.06] text-white/72 backdrop-blur-md transition hover:text-white",
                  subtleGradientBorder,
                )}
              >
                <Bell className="relative z-10 h-4 w-4" />
              </button>
            </div>
          </header>

          {children ?? <Outlet />}
        </main>
      </div>

      {role === "student" ? <BottomNavigation items={navigation} /> : null}
    </div>
  );
}

export default AppLayout;
