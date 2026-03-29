"use client";

import type { ReactNode } from "react";

const techTags = ["React", "TypeScript", "Vite", "Vercel"];

function AboutCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-xl border border-white/10 bg-white/[0.05] p-5">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <div className="mt-3 text-sm leading-7 text-white/72">{children}</div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] px-4 pb-[100px] pt-6 text-white md:px-6">
      <div className="mx-auto max-w-4xl space-y-4">
        <section className="rounded-xl border border-white/10 bg-white/[0.05] p-5">
          <h1 className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            Club Lens
          </h1>
          <p className="mt-3 text-sm text-white/50">
            千山暮雪倾东海，初日潮头又上来
          </p>
        </section>

        <AboutCard title="🔍 这是什么？">
          Club Lens 是一款基于兴趣的社团匹配工具。通过匹配算法，帮你找到志同道合的社团与伙伴。
        </AboutCard>

        <AboutCard title="✨ 核心功能">
          <ul className="space-y-2">
            <li>· 灵魂匹配 — 输入你的兴趣，为你推荐最契合的社团</li>
            <li>· 兴趣探索 — 浏览所有社团，发现你从未想过的可能</li>
            <li>· 盲盒惊喜 — 随机发现意想不到的社团缘分</li>
            <li>· 匹配档案 — 记录你的每一次探索，见证灵魂轨迹</li>
          </ul>
        </AboutCard>

        <AboutCard title="🎨 设计理念">
          暗色调呈现沉浸感，极简界面降低认知负担。我相信好的工具应该像空气一样——用的时候浑然不觉，用完才知离不开。
        </AboutCard>

        <AboutCard title="🛠️ 技术支撑">
          <div className="flex flex-wrap gap-3">
            {techTags.map((tag) => (
              <span
                key={tag}
                className="rounded-[20px] border px-4 py-1.5 text-sm"
                style={{
                  background: "rgba(102,126,234,0.15)",
                  color: "#667eea",
                  borderColor: "rgba(102,126,234,0.3)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </AboutCard>

        <AboutCard title="♥️编程感想">
          <p className="whitespace-pre-line">
            我们又有谁能和时光作对？我们只是在时光中游泳的鱼，时光干涸之后，一切乌有，既无相忘于江湖，也无相濡以沫。我们终将化为尸骨，在不同的坟墓。或许有人前来踏青携酒，而那又如何？谁能还给我们那些曾经的幸福？谁能证明我们曾经爱过？
            {"\n\n"}
            而爱又是什么？是柏拉图的纯精神，还是西门庆的纯肉体？两者之间，又是谁高谁低？
            {"\n\n"}
            整个宇宙都在膨胀，一切都在离我们远去。而谁在远方的唇，呢喃出这样一句“归来兮，我等着你”？
          </p>
        </AboutCard>

        <section className="rounded-xl border border-white/10 bg-white/[0.05] p-5 text-center">
          <p className="text-sm text-white/72">Made with 🤍 for curious souls</p>
          <p className="mt-2 text-xs uppercase tracking-[0.24em] text-white/42">© 2026 Club Lens</p>
        </section>
      </div>
    </div>
  );
}
