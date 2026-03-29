"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useState, type MouseEvent, type ReactNode } from "react";
import { NavLink } from "react-router";

import type { NavigationItem } from "../lib/navigation";

function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

const goldBorder = [
  "before:pointer-events-none",
  "before:absolute before:inset-0 before:rounded-[inherit] before:p-[0.5px]",
  "before:[background:linear-gradient(135deg,rgba(212,175,55,0.45),rgba(255,215,0,0.12),rgba(212,175,55,0.35))]",
  "before:[mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)]",
  "before:[mask-composite:exclude]",
  "before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)]",
  "before:[-webkit-mask-composite:xor]",
].join(" ");

const goldBorderOuter = [
  "before:pointer-events-none",
  "before:absolute before:inset-0 before:rounded-[inherit] before:p-[0.5px]",
  "before:[background:linear-gradient(160deg,rgba(212,175,55,0.50),rgba(255,223,0,0.06),rgba(180,150,40,0.40))]",
  "before:[mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)]",
  "before:[mask-composite:exclude]",
  "before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)]",
  "before:[-webkit-mask-composite:xor]",
].join(" ");

interface Ripple {
  id: number;
  x: number;
  y: number;
}

let rippleCounter = 0;

function useRipple() {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const spawn = useCallback((event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const id = rippleCounter + 1;

    rippleCounter = id;
    setRipples((previous) => [...previous, { id, x, y }]);

    window.setTimeout(() => {
      setRipples((previous) => previous.filter((ripple) => ripple.id !== id));
    }, 600);
  }, []);

  return { ripples, spawn };
}

function RippleContainer({ ripples }: { ripples: Ripple[] }) {
  return (
    <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ scale: 0, opacity: 0.45 }}
            animate={{ scale: 2.5, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/30"
            style={{ left: ripple.x, top: ripple.y }}
          />
        ))}
      </AnimatePresence>
    </span>
  );
}

function ActiveIndicator() {
  return (
    <motion.span
      layoutId="nav-active-indicator"
      className="absolute -bottom-[1px] left-1/2 h-[2px] w-6 -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 shadow-[0_0_8px_rgba(212,175,55,0.6)]"
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
    />
  );
}

function ActiveGlow() {
  return (
    <motion.span
      layoutId="nav-active-glow"
      className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-b from-amber-500/[0.08] via-yellow-400/[0.04] to-transparent"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    />
  );
}

export function NavigationLink({
  item,
  compact = false,
}: {
  item: NavigationItem;
  compact?: boolean;
}) {
  const Icon = item.icon;
  const { ripples, spawn } = useRipple();

  return (
    <NavLink to={item.href} className="relative">
      {({ isActive }) => (
        <motion.div
          whileTap={{ scale: 0.92 }}
          whileHover={{ scale: 1.04 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          onClick={spawn}
          className={cn(
            "group relative flex items-center gap-2.5 overflow-hidden rounded-2xl",
            "px-4 py-2.5 text-sm font-medium",
            "bg-white/[0.03] backdrop-blur-md",
            "border-[0.5px] border-amber-400/[0.08]",
            goldBorder,
            "text-white/50",
            "transition-colors duration-300",
            isActive && "!border-amber-400/20 !text-amber-300 shadow-[0_0_20px_-4px_rgba(212,175,55,0.15)]",
            !isActive && "hover:text-white/80 hover:border-amber-400/[0.12]",
            compact && "flex-1 flex-col justify-center gap-1 px-1.5 py-2.5 text-[9px] tracking-wide",
          )}
        >
          <RippleContainer ripples={ripples} />
          <AnimatePresence>{isActive ? <ActiveGlow /> : null}</AnimatePresence>

          <Icon
            className={cn(
              "relative z-10 h-[18px] w-[18px] transition-colors duration-300",
              isActive
                ? "text-amber-400 drop-shadow-[0_0_6px_rgba(255,215,0,0.45)]"
                : "text-white/40 group-hover:text-white/70",
              compact && "h-4 w-4",
            )}
          />

          <span
            className={cn(
              "relative z-10 transition-colors duration-300",
              compact && "leading-tight",
            )}
          >
            {item.label}
          </span>

          {isActive && compact ? <ActiveIndicator /> : null}
        </motion.div>
      )}
    </NavLink>
  );
}

export function TopNavigation({
  items,
  logo,
}: {
  items: NavigationItem[];
  logo?: ReactNode;
}) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.1 }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <div
        className={cn(
          "relative flex w-full max-w-3xl items-center justify-between",
          "rounded-[22px] border-[0.5px] border-amber-400/[0.10]",
          "bg-[#09090b]/70 px-3 py-2 backdrop-blur-2xl backdrop-saturate-150",
          goldBorderOuter,
          "after:pointer-events-none after:absolute after:inset-x-6 after:-bottom-px after:h-[1px]",
          "after:bg-gradient-to-r after:from-transparent after:via-amber-400/25 after:to-transparent",
          "shadow-[0_4px_30px_-4px_rgba(0,0,0,0.5),0_0_40px_-8px_rgba(212,175,55,0.06)]",
        )}
      >
        {logo ? (
          <div className="mr-4 flex items-center gap-2 pl-2">
            {logo}
          </div>
        ) : null}

        <nav className="flex items-center gap-1.5">
          {items.map((item) => (
            <NavigationLink key={item.href} item={item} />
          ))}
        </nav>
      </div>
    </motion.header>
  );
}

export function BottomNavigation({ items }: { items: NavigationItem[] }) {
  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.15 }}
      className="fixed inset-x-0 bottom-0 z-50 px-4 pb-5 pt-2"
    >
      <div className="pointer-events-none absolute inset-x-0 -top-8 h-12 bg-gradient-to-t from-black/40 to-transparent" />

      <div className="mx-auto max-w-md">
        <div
          className={cn(
            "relative overflow-hidden rounded-[24px]",
            "border-[0.5px] border-amber-400/[0.10]",
            "bg-[#09090b]/72 px-2 py-2 backdrop-blur-2xl backdrop-saturate-150",
            goldBorderOuter,
            "after:pointer-events-none after:absolute after:inset-x-8 after:top-0 after:h-[1px]",
            "after:bg-gradient-to-r after:from-transparent after:via-amber-400/30 after:to-transparent",
            "shadow-[0_-4px_30px_-4px_rgba(0,0,0,0.5),0_0_40px_-8px_rgba(212,175,55,0.06)]",
          )}
        >
          <nav className="flex items-stretch gap-1">
            {items.map((item) => (
              <NavigationLink key={item.href} item={item} compact />
            ))}
          </nav>
        </div>
      </div>
    </motion.div>
  );
}

export function SideNavigation({ items }: { items: NavigationItem[] }) {
  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.1 }}
      className="fixed inset-y-0 left-0 z-50 flex items-center pl-4"
    >
      <div
        className={cn(
          "relative flex flex-col gap-2 rounded-[20px]",
          "border-[0.5px] border-amber-400/[0.10]",
          "bg-[#09090b]/72 px-2 py-3 backdrop-blur-2xl backdrop-saturate-150",
          goldBorderOuter,
          "after:pointer-events-none after:absolute after:inset-y-6 after:-right-px after:w-[1px]",
          "after:bg-gradient-to-b after:from-transparent after:via-amber-400/25 after:to-transparent",
          "shadow-[4px_0_30px_-4px_rgba(0,0,0,0.5),0_0_40px_-8px_rgba(212,175,55,0.06)]",
        )}
      >
        <nav className="flex flex-col gap-1.5">
          {items.map((item) => (
            <NavigationLink key={item.href} item={item} />
          ))}
        </nav>
      </div>
    </motion.aside>
  );
}
