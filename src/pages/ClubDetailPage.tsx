"use client";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

import { supabase } from "../lib/supabase";

interface Club {
  id: string;
  name: string;
  club_slogan: string;
  club_desc: string;
  club_cover: string;
  category: string;
}

export default function ClubDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [club, setClub] = useState<Club | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!id || !supabase) {
      setLoading(false);
      setError(true);
      return;
    }

    let cancelled = false;

    void (async () => {
      setLoading(true);

      const { data, error: err } = await supabase
        .from("clubs")
        .select("id, name, club_slogan, club_desc, club_cover, category")
        .eq("id", id)
        .single<Club>();

      if (cancelled) {
        return;
      }

      if (err || !data) {
        setError(true);
      } else {
        setClub(data);
      }

      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-amber-500 border-t-transparent" />
      </div>
    );
  }

  if (error || !club) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center px-6">
        <p className="mb-4 text-lg text-gray-400">社团不存在或加载失败</p>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="text-amber-400 underline"
        >
          ← 返回
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24">
      <div className="sticky top-0 z-10 bg-[#0a0a0a]/80 px-4 py-3 backdrop-blur-md">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-gray-400 transition-colors hover:text-white"
        >
          <span className="text-lg">←</span>
          <span className="text-sm">返回</span>
        </button>
      </div>

      {club.club_cover ? (
        <div className="relative w-full overflow-hidden aspect-[16/9]">
          <img
            src={club.club_cover}
            alt={club.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
          {club.category ? (
            <span className="absolute left-4 top-4 rounded-full border border-amber-500/20 bg-amber-500/20 px-3 py-1 text-xs font-medium text-amber-400 backdrop-blur-sm">
              {club.category.toUpperCase()}
            </span>
          ) : null}
        </div>
      ) : null}

      <div className="relative z-[5] px-6 -mt-8">
        <h1 className="mb-3 text-3xl font-bold text-white">{club.name}</h1>

        {club.club_slogan ? (
          <p className="mb-6 text-base italic leading-relaxed text-amber-400/80">
            "{club.club_slogan}"
          </p>
        ) : null}

        {club.club_desc ? (
          <div className="rounded-2xl border border-white/5 bg-white/5 p-5">
            <h2 className="mb-3 text-sm uppercase tracking-wider text-gray-500">关于我们</h2>
            <p className="whitespace-pre-line leading-relaxed text-gray-300">
              {club.club_desc}
            </p>
          </div>
        ) : null}

        <div className="mt-6 rounded-2xl border border-white/5 bg-white/5 p-5">
          <h2 className="mb-3 text-sm uppercase tracking-wider text-gray-500">
            🚀 加入方式
          </h2>
          <p className="text-sm text-gray-400">更多信息即将上线，敬请期待...</p>
        </div>
      </div>
    </div>
  );
}
