import {
  Compass,
  Dice5,
  Info,
  LayoutDashboard,
  Sparkles,
  UserRound,
  type LucideIcon,
} from "lucide-react";

export type AppRole = "student" | "club_admin";

export type NavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const studentNavigation: NavigationItem[] = [
  { label: "Explore", href: "/explore", icon: Compass },
  { label: "Match", href: "/match", icon: Sparkles },
  { label: "BlindBox", href: "/blindbox", icon: Dice5 },
  { label: "Me", href: "/me", icon: UserRound },
  { label: "About", href: "/about", icon: Info },
];

export const adminNavigation: NavigationItem[] = [
  { label: "Dashboard", href: "/explore", icon: LayoutDashboard },
  { label: "Match", href: "/match", icon: Sparkles },
  { label: "BlindBox", href: "/blindbox", icon: Dice5 },
  { label: "Profile", href: "/me", icon: UserRound },
];
