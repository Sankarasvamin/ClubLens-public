"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

export interface GlassCardProps {
  club_name?: string;
  title?: string;
  category?: string | null;
  score?: number;
  resonance_whisper?: string;
  rank?: number;
  isHero?: boolean;
  onClick?: () => void;
  className?: string;
  children?: ReactNode;
  delay?: number;
}

function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

const RANK_MEDAL: Record<number, string> = {
  1: "🥇",
  2: "🥈",
  3: "🥉",
};

export default function GlassCard({
  club_name,
  title,
  category,
  score,
  resonance_whisper,
  rank,
  isHero = false,
  onClick,
  className,
  children,
  delay = 0,
}: GlassCardProps) {
  const resolvedTitle = (club_name ?? title ?? "").trim();
  const matchPercent = score !== undefined ? Math.round(score * 100) : null;

  return (
    <motion.div
      className={cn("h-full", className)}
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 25, delay }}
    >
      <div
        onClick={onClick}
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={(event) => {
          if (onClick && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            onClick();
          }
        }}
        className={cn(
          "group relative flex min-h-[280px] h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl p-6",
          "border-[0.5px] border-white/10 bg-[#0a0a0a]/60 backdrop-blur-2xl shadow-2xl",
          "transition-all duration-500 hover:border-brand-gold/50",
          isHero && "min-h-[340px]",
        )}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-gold/5 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

        {isHero ? (
          <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-brand-gold/[0.04] blur-3xl transition-all duration-1000 group-hover:bg-brand-gold/[0.08]" />
        ) : null}

        {!resolvedTitle ? (
          <div className="relative z-10 h-full">{children}</div>
        ) : (
          <>
            <div className="relative z-10 flex items-start justify-between">
              <span className="rounded-full border-[0.5px] border-brand-gold/20 bg-brand-gold/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-brand-gold">
                {category || "EXPLORE"}
              </span>

              <div className="flex items-center gap-2">
                {rank !== undefined && RANK_MEDAL[rank] ? (
                  <span className="text-base">{RANK_MEDAL[rank]}</span>
                ) : null}
                {matchPercent !== null ? (
                  <span className="font-mono text-xs tracking-wider text-white/40">
                    {matchPercent}% MATCH
                  </span>
                ) : null}
              </div>
            </div>

            <div className="relative z-10 mb-4 mt-8 flex flex-1 items-center">
              <div>
                <h2
                  className={cn(
                    "font-bold tracking-wide text-white transition-colors duration-300 group-hover:text-brand-gold",
                    isHero ? "text-3xl md:text-4xl" : "text-2xl",
                  )}
                >
                  {resolvedTitle}
                </h2>

                {isHero && rank === 1 ? (
                  <p className="mt-2 font-mono text-xs uppercase tracking-widest text-brand-gold/50">
                    ★ 最佳灵魂共鸣 ★
                  </p>
                ) : null}
              </div>
            </div>

            <div className="relative z-10 mt-auto border-t border-white/5 pt-4">
              {resonance_whisper ? (
                <p className="line-clamp-3 text-sm italic leading-relaxed text-brand-gold/80">
                  &ldquo;{resonance_whisper}&rdquo;
                </p>
              ) : (
                <p className="text-sm italic text-white/20">等待灵魂信号接入...</p>
              )}
            </div>

            {children ? <div className="relative z-10 mt-4">{children}</div> : null}

            {matchPercent !== null ? (
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/[0.03]">
                <motion.div
                  className="h-full bg-gradient-to-r from-brand-gold/40 to-brand-gold/80"
                  initial={{ width: 0 }}
                  animate={{ width: `${matchPercent}%` }}
                  transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            ) : null}
          </>
        )}
      </div>
    </motion.div>
  );
}
