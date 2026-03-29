"use client";

import { motion } from "framer-motion";
import { LogIn, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";

import GlassCard from "../components/GlassCard";
import { useAuth } from "../contexts/AuthContext";

function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export default function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading, signIn } = useAuth();
  const [nickname, setNickname] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectTo = useMemo(() => {
    const state = location.state as { from?: { pathname?: string } } | null;
    return state?.from?.pathname || "/me";
  }, [location.state]);

  if (!loading && user) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async () => {
    setError(null);
    setIsSubmitting(true);

    try {
      signIn(nickname.trim());
      navigate(redirectTo, { replace: true });
    } catch (caughtError) {
      const message =
        caughtError instanceof Error ? caughtError.message : "进入失败，请稍后再试。";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-black bg-club-aurora px-4 py-8 text-white md:px-6 md:py-12">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-brand-gold/80">ClubLens Auth</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
            登录之后，宇宙才知道把你送去哪里
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/60">
            ClubLens 当前使用本地 mock 身份体系。输入一个昵称即可进入，后续 Match 生成的向量也会跟着这个本地身份一起保存。
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <GlassCard className="px-6 py-5" category="signin">
              <p className="text-[11px] uppercase tracking-[0.24em] text-brand-gold/78">Local Identity</p>
              <p className="mt-3 text-sm leading-7 text-white/60">
                你的昵称会被保存到 `localStorage`，作为当前设备上的临时身份。盲盒和匹配都会围绕这个身份累积状态。
              </p>
            </GlassCard>
            <GlassCard className="px-6 py-5" category="profile">
              <p className="text-[11px] uppercase tracking-[0.24em] text-brand-gold/78">Embedding Seed</p>
              <p className="mt-3 text-sm leading-7 text-white/60">
                完成一次 Match 之后，你的 embedding 也会写进本地用户对象。之后 BlindBox 会直接读取它，不再依赖 `profiles` 表。
              </p>
            </GlassCard>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <GlassCard className="overflow-hidden p-0">
            <div className="border-b-[0.5px] border-white/10 px-6 py-5">
              <p className="text-sm text-white/62">输入昵称即可进入当前设备上的 ClubLens 会话。</p>
            </div>

            <div className="space-y-5 px-6 py-6">
              <label className="block">
                <span className="mb-2 block text-sm text-white/68">昵称</span>
                <input
                  value={nickname}
                  onChange={(event) => setNickname(event.target.value)}
                  placeholder="给自己起一个名字"
                  className="w-full rounded-2xl border-[0.5px] border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition focus:border-brand-gold/30"
                />
              </label>

              {error ? (
                <div className="rounded-2xl border-[0.5px] border-rose-400/18 bg-rose-500/[0.08] px-4 py-3 text-sm leading-6 text-rose-200">
                  {error}
                </div>
              ) : null}

              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting || !nickname.trim()}
                className={cn(
                  "inline-flex w-full items-center justify-center gap-2 rounded-2xl border-[0.5px] border-brand-gold/24",
                  "bg-gradient-to-r from-brand-gold to-[#FFD700] px-5 py-3.5 text-sm font-semibold text-black transition",
                  "disabled:cursor-not-allowed disabled:opacity-45",
                )}
              >
                <LogIn className="h-4 w-4" />
                {isSubmitting ? "处理中..." : "进入 ClubLens"}
              </button>

              <p className="text-xs leading-6 text-white/40">
                成功后会自动跳回你刚才要访问的页面：`{redirectTo}`
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
