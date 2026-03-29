"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect } from "react";

function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export interface ClubDetailEntity {
  club_name: string;
  club_slogan?: string | null;
  club_desc?: string | null;
  club_cover?: string | null;
  category?: string | null;
  tags?: string[] | null;
  rank?: number | null;
  matchPercent?: number | null;
}

interface ClubDetailModalProps {
  club: ClubDetailEntity | null;
  onClose: () => void;
}

const CATEGORY_DNA: Record<
  string,
  {
    accent: string;
    badge: string;
    glow: string;
    gradFrom: string;
    emoji: string;
  }
> = {
  TECH: {
    accent: "text-violet-400",
    badge: "bg-violet-500/20 text-violet-300 border-violet-500/30",
    glow: "rgba(139,92,246,0.25)",
    gradFrom: "from-violet-900/40",
    emoji: "🤖",
  },
  ACADEMIC: {
    accent: "text-blue-400",
    badge: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    glow: "rgba(59,130,246,0.25)",
    gradFrom: "from-blue-900/40",
    emoji: "📐",
  },
  ART: {
    accent: "text-amber-400",
    badge: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    glow: "rgba(245,158,11,0.25)",
    gradFrom: "from-amber-900/40",
    emoji: "🎨",
  },
  ARTS: {
    accent: "text-amber-400",
    badge: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    glow: "rgba(245,158,11,0.25)",
    gradFrom: "from-amber-900/40",
    emoji: "🎨",
  },
  SPORT: {
    accent: "text-emerald-400",
    badge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    glow: "rgba(16,185,129,0.25)",
    gradFrom: "from-emerald-900/40",
    emoji: "⚡",
  },
  SPORTS: {
    accent: "text-emerald-400",
    badge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    glow: "rgba(16,185,129,0.25)",
    gradFrom: "from-emerald-900/40",
    emoji: "⚡",
  },
  CULTURE: {
    accent: "text-stone-400",
    badge: "bg-stone-400/20 text-stone-300 border-stone-400/30",
    glow: "rgba(168,162,158,0.25)",
    gradFrom: "from-stone-800/40",
    emoji: "📜",
  },
  SOCIAL: {
    accent: "text-rose-400",
    badge: "bg-rose-500/20 text-rose-300 border-rose-500/30",
    glow: "rgba(244,63,94,0.25)",
    gradFrom: "from-rose-900/40",
    emoji: "💛",
  },
  CHARITY: {
    accent: "text-rose-400",
    badge: "bg-rose-500/20 text-rose-300 border-rose-500/30",
    glow: "rgba(244,63,94,0.25)",
    gradFrom: "from-rose-900/40",
    emoji: "💛",
  },
  DATA: {
    accent: "text-cyan-400",
    badge: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
    glow: "rgba(6,182,212,0.25)",
    gradFrom: "from-cyan-900/40",
    emoji: "📊",
  },
};

const DEFAULT_DNA = {
  accent: "text-gray-400",
  badge: "bg-gray-500/20 text-gray-300 border-gray-500/30",
  glow: "rgba(156,163,175,0.15)",
  gradFrom: "from-gray-800/40",
  emoji: "✦",
};

export default function ClubDetailModal({ club, onClose }: ClubDetailModalProps) {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    },
    [onClose],
  );

  useEffect(() => {
    if (!club) {
      return;
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [club, handleKeyDown]);

  const catKey = (club?.category ?? "").toUpperCase();
  const dna = CATEGORY_DNA[catKey] ?? DEFAULT_DNA;
  const pct = club?.matchPercent != null ? `${club.matchPercent.toFixed(1)}%` : null;

  return (
    <AnimatePresence>
      {club ? (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.button
            type="button"
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            aria-label="关闭详情"
            onClick={onClose}
          />

          <motion.div
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto overflow-x-hidden rounded-3xl border-[0.5px] border-white/[0.08] bg-[#0a0a0f]/95 shadow-2xl shadow-black/60 backdrop-blur-3xl"
            initial={{ opacity: 0, scale: 0.86, y: 60 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 40 }}
            transition={{ type: "spring", stiffness: 320, damping: 28, mass: 0.82 }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border-[0.5px] border-white/10 bg-black/40 text-white/60 backdrop-blur-md transition-all duration-200 hover:bg-white/10 hover:text-white"
              aria-label="关闭"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <div className="relative h-56 w-full overflow-hidden md:h-72">
              {club.club_cover ? (
                <img
                  src={club.club_cover}
                  alt={club.club_name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div
                  className={cn(
                    "flex h-full w-full items-center justify-center bg-gradient-to-br",
                    dna.gradFrom,
                    "to-black/60",
                  )}
                >
                  <span className="text-8xl opacity-20">{dna.emoji}</span>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/40 to-transparent" />

              {club.rank != null ? (
                <div
                  className={cn(
                    "absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-2xl border-[0.5px] border-white/15 bg-black/50 font-bold text-white backdrop-blur-md",
                    club.rank === 1 && "border-amber-400/40 bg-amber-500/30 text-amber-200",
                  )}
                >
                  <span className="text-lg">{club.rank}</span>
                </div>
              ) : null}
            </div>

            <div className="relative -mt-8 px-6 pb-8 md:px-8">
              <div className="mb-4 flex items-center gap-3">
                {club.category ? (
                  <span
                    className={cn(
                      "rounded-full border-[0.5px] px-3 py-1 text-[11px] font-bold uppercase tracking-widest backdrop-blur-md",
                      dna.badge,
                    )}
                  >
                    {club.category}
                  </span>
                ) : null}
              </div>

              <motion.h2
                className="mb-3 text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.45 }}
              >
                {club.club_name}
              </motion.h2>

              {club.club_slogan ? (
                <motion.p
                  className="mb-5 text-base italic leading-relaxed text-white/50 md:text-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.16, duration: 0.45 }}
                >
                  "{club.club_slogan}"
                </motion.p>
              ) : null}

              <motion.div
                className="mb-5 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.22, duration: 0.45 }}
              />

              <motion.div
                className="mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.45 }}
              >
                <h3 className="mb-3 text-xs font-medium uppercase tracking-widest text-white/25">
                  关于我们
                </h3>
                <p className="whitespace-pre-line text-sm leading-relaxed text-white/62 md:text-base">
                  {club.club_desc || "该社团暂未填写完整介绍。"}
                </p>
              </motion.div>

              {club.tags && club.tags.length > 0 ? (
                <motion.div
                  className="mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.34, duration: 0.45 }}
                >
                  <h3 className="mb-3 text-xs font-medium uppercase tracking-widest text-white/25">
                    标签
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {club.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border-[0.5px] border-white/[0.08] bg-white/[0.05] px-3 py-1 text-xs text-white/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ) : null}

              {pct ? (
                <motion.div
                  className="rounded-2xl border-[0.5px] border-white/[0.06] bg-white/[0.03] p-5"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.45 }}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-widest text-white/25">
                      灵魂共鸣度
                    </span>
                    <span className={cn("text-2xl font-bold tabular-nums", dna.accent)}>{pct}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${dna.glow.replace("0.25", "0.5")}, ${dna.glow.replace("0.25", "0.9")})`,
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${club.matchPercent ?? 0}%` }}
                      transition={{ delay: 0.6, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </motion.div>
              ) : null}

              <motion.button
                type="button"
                className="mt-6 w-full rounded-xl border-[0.5px] border-white/[0.08] bg-white/[0.06] py-3.5 text-sm font-medium tracking-wide text-white/50 transition-all duration-200 hover:bg-white/[0.1] hover:text-white/80"
                onClick={onClose}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.46, duration: 0.45 }}
                whileTap={{ scale: 0.97 }}
              >
                关闭详情
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
