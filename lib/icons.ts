import {
  Target,
  Megaphone,
  TrendingUp,
  Users,
  Handshake,
  Lightbulb,
  Rocket,
  Globe,
  BarChart3,
  Briefcase,
  Compass,
  Award,
  Building2,
  Sparkles,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

/** Icons the admin can pick for an expertise card. Stored as the key string. */
export const ICONS = {
  target: Target,
  megaphone: Megaphone,
  growth: TrendingUp,
  team: Users,
  handshake: Handshake,
  idea: Lightbulb,
  rocket: Rocket,
  globe: Globe,
  chart: BarChart3,
  briefcase: Briefcase,
  compass: Compass,
  award: Award,
  building: Building2,
  sparkles: Sparkles,
  shield: ShieldCheck,
} satisfies Record<string, LucideIcon>;

export type IconKey = keyof typeof ICONS;
export const ICON_KEYS = Object.keys(ICONS) as [IconKey, ...IconKey[]];
