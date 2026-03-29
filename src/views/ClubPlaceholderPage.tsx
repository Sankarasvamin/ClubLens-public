import GlassCard from "../components/GlassCard";

type ClubPlaceholderPageProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function ClubPlaceholderPage({
  eyebrow,
  title,
  description,
}: ClubPlaceholderPageProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
      <GlassCard className="p-7 md:p-8">
        <p className="text-xs uppercase tracking-[0.32em] text-brand-gold/80">{eyebrow}</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">{title}</h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/66">{description}</p>
      </GlassCard>

      <GlassCard className="p-6" delay={0.08}>
        <p className="text-sm text-white/72">Module status</p>
        <div className="relative mt-4 overflow-hidden rounded-2xl border-[0.5px] border-white/10 bg-white/[0.04] p-4 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:p-[0.5px] before:[background:linear-gradient(135deg,rgba(255,255,255,0.22),rgba(255,255,255,0.08),rgba(212,175,55,0.16))] before:[mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[mask-composite:exclude] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor]">
          <p className="text-lg font-medium text-white">Ready for feature wiring</p>
          <p className="mt-2 text-sm leading-6 text-white/60">
            Routing, layout shell, and motion card foundation are already in place.
          </p>
        </div>
      </GlassCard>
    </div>
  );
}

export default ClubPlaceholderPage;
