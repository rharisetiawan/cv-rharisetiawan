import {
  BarChart3,
  Settings,
  Target,
  Rocket,
  Code2,
  Database,
  Layout,
  Github,
  Headphones,
  Briefcase,
  Mail,
  Linkedin,
  Globe,
  GraduationCap,
  Users,
  Trophy,
  Lightbulb,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "./content/types";

const ICONS: Record<IconName, LucideIcon> = {
  "bar-chart": BarChart3,
  settings: Settings,
  target: Target,
  rocket: Rocket,
  code: Code2,
  database: Database,
  layout: Layout,
  github: Github,
  headphones: Headphones,
  briefcase: Briefcase,
  mail: Mail,
  linkedin: Linkedin,
  globe: Globe,
  "graduation-cap": GraduationCap,
  users: Users,
  trophy: Trophy,
  lightbulb: Lightbulb,
};

export const ICON_OPTIONS: IconName[] = Object.keys(ICONS) as IconName[];

export function Icon({
  name,
  size = 24,
  className,
}: {
  name: IconName | string;
  size?: number;
  className?: string;
}) {
  const Cmp = ICONS[name as IconName] ?? Briefcase;
  return <Cmp size={size} className={className} />;
}
