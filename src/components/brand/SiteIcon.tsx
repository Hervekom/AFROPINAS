import {
  Award,
  Camera,
  Crown,
  Flower2,
  Gem,
  Hand,
  Heart,
  MapPin,
  Scissors,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { SiteIconKey } from '../../data/brand';

const ICONS: Record<SiteIconKey, LucideIcon> = {
  sparkles: Sparkles,
  crown: Crown,
  scissors: Scissors,
  hand: Hand,
  flower: Flower2,
  camera: Camera,
  gem: Gem,
  shield: ShieldCheck,
  heart: Heart,
  users: Users,
  award: Award,
  map: MapPin,
};

export function SiteIcon({ iconKey, className }: { iconKey: SiteIconKey; className?: string }) {
  const Icon = ICONS[iconKey] ?? Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}
