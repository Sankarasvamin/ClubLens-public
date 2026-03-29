"use client";

import { startTransition, useEffect, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, type Variants } from "framer-motion";

import GlassCard from "../components/GlassCard";
import ClubDetailModal, { type ClubDetailEntity } from "../components/ClubDetailModal";
import { supabase } from "../lib/supabase";

type ExploreFilter =
  | "all"
  | "academic"
  | "arts"
  | "sports"
  | "tech"
  | "charity"
  | "culture"
  | "other";

interface ClubRecord {
  id: string;
  club_name?: string | null;
  name?: string | null;
  club_slogan?: string | null;
  club_desc?: string | null;
  club_cover?: string | null;
  category?: string | null;
  tags?: string[] | null;
  is_active?: boolean;
}

const FILTERS: Array<{ label: string; value: ExploreFilter }> = [
  { label: "全部", value: "all" },
  { label: "学术", value: "academic" },
  { label: "艺术", value: "arts" },
  { label: "体育", value: "sports" },
  { label: "技术", value: "tech" },
  { label: "公益", value: "charity" },
  { label: "文化", value: "culture" },
];

function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

function normalizeCategory(category?: string | null): Exclude<ExploreFilter, "all"> {
  const normalized = category?.trim().toLowerCase() ?? "";

  if (normalized.includes("academic") || normalized.includes("学术")) return "academic";
  if (normalized.includes("art") || normalized.includes("艺术")) return "arts";
  if (normalized.includes("sport") || normalized.includes("体育")) return "sports";
  if (normalized.includes("tech") || normalized.includes("技术")) return "tech";
  if (normalized.includes("charity") || normalized.includes("公益")) return "charity";
  if (normalized.includes("culture") || normalized.includes("文化")) return "culture";

  return "other";
}

function easeInOutCubic(value: number) {
  return value < 0.5
    ? 4 * value * value * value
    : 1 - Math.pow(-2 * value + 2, 3) / 2;
}

function pianoStaggerDelay(index: number, total: number) {
  const baseDelay = 0.08;
  const totalWindow = 0.6;

  if (total < 2) return baseDelay;
  return baseDelay + totalWindow * easeInOutCubic(index / (total - 1));
}

function computeSpan(club: ClubRecord, index: number, total: number): 1 | 2 {
  const title = club.club_name?.trim() || club.name?.trim() || "";
  if (index === 0) return 2;
  if (title.length > 12 && index % 4 === 2) return 2;
  if (total > 4 && (index + 1) % 5 === 0) return 2;
  return 1;
}

function cardRhythmClass(index: number) {
  const rhythm = index % 6;
  if (rhythm === 1 || rhythm === 4) return "lg:translate-y-10";
  if (rhythm === 2) return "lg:-translate-y-4";
  if (rhythm === 5) return "lg:translate-y-6";
  return "";
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.06,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 42,
    scale: 0.96,
    filter: "blur(4px)",
  },
  visible: (delaySeconds: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      delay: delaySeconds,
      type: "spring",
      stiffness: 260,
      damping: 24,
      mass: 0.84,
      opacity: { delay: delaySeconds, duration: 0.34, ease: "easeOut" },
      filter: { delay: delaySeconds, duration: 0.28, ease: "easeOut" },
    },
  }),
  exit: {
    opacity: 0,
    y: -18,
    scale: 0.98,
    filter: "blur(2px)",
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

function DefaultCover() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-brand-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_22%,rgba(212,175,55,0.52),transparent_34%),radial-gradient(circle_at_82%_28%,rgba(255,255,255,0.12),transparent_22%),radial-gradient(circle_at_68%_82%,rgba(212,175,55,0.18),transparent_32%),linear-gradient(145deg,rgba(212,175,55,0.14),rgba(10,10,10,0.98))]" />
      <div className="absolute -left-6 top-6 h-24 w-24 rounded-full bg-brand-gold/34 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-32 w-32 rounded-full bg-brand-gold/18 blur-[78px]" />
    </div>
  );
}

function ExploreCard({
  club,
  index,
  total,
  onOpen,
}: {
  club: ClubRecord;
  index: number;
  total: number;
  onOpen: (club: ClubRecord) => void;
}) {
  const category = normalizeCategory(club.category);
  const coverImage = club.club_cover || null;
  const span = computeSpan(club, index, total);

  return (
    <motion.article
      layout
      custom={pianoStaggerDelay(index, total)}
      variants={itemVariants}
      className={cn(
        "transform-gpu",
        span === 2 && "md:col-span-2 xl:col-span-2",
        cardRhythmClass(index),
      )}
    >
      <GlassCard
        category={category}
        className="h-full overflow-hidden p-0"
        onClick={() => onOpen(club)}
      >
        <div className={cn("relative overflow-hidden", span === 2 ? "h-64" : "h-56")}>
          {coverImage ? (
            <>
              <img
                src={coverImage}
                alt={club.club_name?.trim() || club.name?.trim() || "未命名社团"}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/24 to-brand-black" />
            </>
          ) : (
            <DefaultCover />
          )}

          <div className="absolute inset-x-5 top-5 flex items-start justify-between gap-3">
            <span className="rounded-full border-[0.5px] border-white/10 bg-brand-black/48 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-brand-gold/80 backdrop-blur-md">
              {club.category || "其他"}
            </span>
            <span className="rounded-full border-[0.5px] border-white/10 bg-brand-black/42 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-white/62 backdrop-blur-md">
              {category}
            </span>
          </div>

          <div className="absolute inset-x-5 bottom-5">
            <h2 className="text-2xl font-semibold tracking-tight text-white md:text-[28px]">
              {club.club_name || club.name || "未命名社团"}
            </h2>
            {club.club_slogan ? (
              <p className="mt-2 text-sm italic leading-6 text-white/74">“{club.club_slogan}”</p>
            ) : null}
          </div>
        </div>

        <div className="px-6 pb-6 pt-5">
          <p className={cn("text-sm leading-7 text-white/64", span === 2 ? "min-h-[84px]" : "min-h-[112px]")}>
            {club.club_desc || "这个社团还没有补充更多介绍，但它已经在你的发现流里留下了一个位置。"}
          </p>

          <div className="mt-6 flex flex-wrap gap-2 border-t-[0.5px] border-white/10 pt-4">
            {(club.tags ?? []).slice(0, span === 2 ? 5 : 4).map((tag) => (
              <span
                key={tag}
                className="rounded-full border-[0.5px] border-white/10 bg-white/5 px-3 py-1 text-[11px] tracking-[0.08em] text-white/58"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </GlassCard>
    </motion.article>
  );
}

export default function ExplorePage() {
  const [clubs, setClubs] = useState<ClubRecord[]>([]);
  const [activeFilter, setActiveFilter] = useState<ExploreFilter>("all");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedClub, setSelectedClub] = useState<ClubDetailEntity | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchClubs() {
      if (!supabase) {
        setError("Supabase 环境变量未配置，无法加载发现页数据。");
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);

      const { data, error: queryError } = await supabase
        .from("clubs")
        .select("*")
        .eq("is_active", true);

      if (cancelled) return;

      if (queryError) {
        setError(queryError.message || "社团数据加载失败。");
        setClubs([]);
        setIsLoading(false);
        return;
      }

      setClubs(
        (((data as ClubRecord[] | null) ?? []).map((club) => ({
          ...club,
          club_name: club.club_name?.trim() || club.name?.trim() || null,
        }))),
      );
      setIsLoading(false);
    }

    void fetchClubs();

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredClubs = useMemo(
    () =>
      clubs.filter((club) =>
        activeFilter === "all" ? true : normalizeCategory(club.category) === activeFilter,
      ),
    [activeFilter, clubs],
  );

  return (
    <div className="space-y-10">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-[0.35em] text-brand-gold/80">Explore</p>
        <div className="mt-4 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
              在校园社团星图里
              <span className="text-brand-gold"> 找到下一次靠近</span>
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/62">
              各种社团介绍在下面，每一个标签可以单击打开
            </p>
          </div>

          <GlassCard className="px-6 py-5" category="arts">
            <p className="text-[11px] uppercase tracking-[0.24em] text-brand-gold/78">Visual Rhythm</p>
            <p className="mt-3 text-sm leading-7 text-white/62">
              一饮一啄天注定，无根无地眼前身。万载豪情空自许，一朝风雨付他人。
            </p>
          </GlassCard>
        </div>
      </div>

      <LayoutGroup>
        <div className="mx-auto flex max-w-6xl flex-wrap gap-3">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.value;
            return (
              <motion.button
                key={filter.value}
                layout
                type="button"
                onClick={() => {
                  startTransition(() => {
                    setActiveFilter(filter.value);
                  });
                }}
                className={cn(
                  "relative overflow-hidden rounded-full border-[0.5px] px-4 py-2 text-sm tracking-[0.08em] transition",
                  isActive
                    ? "border-brand-gold/35 bg-brand-gold/12 text-brand-gold"
                    : "border-white/10 bg-white/5 text-white/62 hover:text-white",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="explore-filter-highlight"
                    className="absolute inset-0 rounded-full bg-brand-gold/10"
                    transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  />
                ) : null}
                <span className="relative z-10">{filter.label}</span>
              </motion.button>
            );
          })}
        </div>

        {isLoading ? (
          <GlassCard className="mx-auto max-w-6xl px-6 py-14 text-center">
            <p className="text-sm uppercase tracking-[0.24em] text-brand-gold/78">Loading Clubs</p>
            <p className="mt-4 text-sm leading-7 text-white/60">正在从 Supabase 拉取激活社团列表…</p>
          </GlassCard>
        ) : error ? (
          <GlassCard className="mx-auto max-w-4xl px-6 py-14 text-center">
            <p className="text-sm uppercase tracking-[0.24em] text-brand-gold/78">Data Error</p>
            <p className="mt-4 text-sm leading-7 text-white/60">{error}</p>
          </GlassCard>
        ) : (
          <motion.div
            layout
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredClubs.map((club, index) => (
                <ExploreCard
                  key={club.id}
                  club={club}
                  index={index}
                  total={filteredClubs.length}
                  onOpen={(selected) =>
                    setSelectedClub({
                      club_name: selected.club_name || selected.name || "未命名社团",
                      club_slogan: selected.club_slogan,
                      club_desc: selected.club_desc,
                      club_cover: selected.club_cover,
                      category: selected.category,
                      tags: selected.tags,
                    })
                  }
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {!isLoading && !error && filteredClubs.length === 0 ? (
          <GlassCard className="mx-auto max-w-4xl px-6 py-14 text-center">
            <p className="text-sm uppercase tracking-[0.24em] text-brand-gold/78">No Clubs</p>
            <p className="mt-4 text-sm leading-7 text-white/60">
              当前分类下还没有可展示的社团，你可以切换上面的标签继续探索。
            </p>
          </GlassCard>
        ) : null}
      </LayoutGroup>

      <ClubDetailModal club={selectedClub} onClose={() => setSelectedClub(null)} />
    </div>
  );
}
