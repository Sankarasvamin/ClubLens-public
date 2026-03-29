"use client";

import { LogOut, UserRound } from "lucide-react";
import { useNavigate } from "react-router";

import GlassCard from "../components/GlassCard";
import { useMatchCount } from "../context/MatchCountContext";
import { useAuth } from "../contexts/AuthContext";

function profileLine(label: string, value?: string | null) {
  return (
    <div className="rounded-2xl border-[0.5px] border-white/10 bg-white/[0.03] px-4 py-3">
      <p className="text-[11px] uppercase tracking-[0.22em] text-brand-gold/72">{label}</p>
      <p className="mt-2 text-sm text-white/72">{value?.trim() || "暂未填写"}</p>
    </div>
  );
}

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, hasEmbedding, signOut } = useAuth();
  const { matchCount } = useMatchCount();

  const getMatchComment = (count: number): string => {
    if (count === 0) return "尚未踏足红尘，缘分皆在未知处";
    if (count <= 2) return "初探因果，浅尝辄止，天机尚未显露";
    if (count <= 5) return "三叩命门，渐入佳境，因缘际会自有时";
    if (count <= 9) return "六度轮回犹不倦，执念深处见真章";
    return "十方世界皆已历，此心安处是吾乡";
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/auth", { replace: true });
    } catch (caughtError) {
      console.error("[Profile] signOut failed:", caughtError);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-6 md:px-6 md:py-10">
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-brand-gold/80">Me</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
            个人档案
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/60">
            今日我思人，他日谁思我？无思生即死，无思死亦生
          </p>
          <div className="mt-6 max-w-md rounded-2xl border-[0.5px] border-white/10 bg-white/[0.05] px-6 py-6 text-center">
            <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
              本次灵魂共鸣次数
            </div>
            <div className="mt-3 text-5xl font-bold leading-none text-white">{matchCount}</div>
            <div className="mt-3 text-sm italic leading-7 text-white/60">
              {getMatchComment(matchCount)}
            </div>
          </div>
        </div>

        <GlassCard className="px-6 py-5" category="student">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-brand-gold/78">Current Identity</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">
                {user?.nickname || "新同学"}
              </h2>
              <p className="mt-2 text-sm text-white/55">本地 mock 用户 · {user?.id || "未读取到身份 ID"}</p>
            </div>

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-[0.5px] border-white/10 bg-white/[0.04]">
              <UserRound className="h-7 w-7 text-brand-gold/78" />
            </div>
          </div>
        </GlassCard>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
        <GlassCard className="px-6 py-6" category="profile">
          <div className="grid gap-4 md:grid-cols-2">
            {profileLine("昵称", user?.nickname)}
            {profileLine("角色", "student")}
            {profileLine("向量状态", hasEmbedding ? "已生成 embedding" : "尚未生成 embedding")}
            {profileLine("身份来源", "localStorage / clublens_mock_user")}
          </div>

          <div className="mt-4 rounded-2xl border-[0.5px] border-white/10 bg-white/[0.03] px-4 py-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-brand-gold/72">Bio</p>
            <p className="mt-2 text-sm leading-7 text-white/68">
              当前项目已切换为本地 mock 认证链路。做完 Match 后，embedding 会直接写进本地用户对象，BlindBox 会优先读取这份本地向量。
            </p>
          </div>
        </GlassCard>

        <GlassCard className="px-6 py-6" category="session">
          <p className="text-[11px] uppercase tracking-[0.24em] text-brand-gold/78">Session</p>
          <p className="mt-3 text-sm leading-7 text-white/60">
            当前登录态已经接入全局 `AuthContext`。需要退出账号、切换邮箱或重新建立会话时，可以直接在这里完成。
          </p>

          <button
            type="button"
            onClick={handleSignOut}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl border-[0.5px] border-white/10 bg-white/[0.04] px-5 py-3 text-sm text-white/72 transition hover:border-brand-gold/22 hover:text-brand-gold"
          >
            <LogOut className="h-4 w-4" />
            退出登录
          </button>
        </GlassCard>
      </section>
    </div>
  );
}
