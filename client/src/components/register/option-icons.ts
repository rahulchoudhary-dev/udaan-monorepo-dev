import type { IconComponent } from '@/constants/landing-content';
import {
  SunIcon,
  MoonIcon,
  RefreshIcon,
  PhoneIcon,
  ChatIcon,
  SmartphoneIcon,
  UtensilsIcon,
  BedIcon,
  CarIcon,
  ShieldCheckIcon,
  HeartPulseIcon,
  ShirtIcon,
  CalendarIcon,
  GiftIcon,
  ClockIcon,
  RupeeIcon,
  GraduationCapIcon,
  TrendingUpIcon,
} from '@/components/landing/icons';

/** Resolves the `icon` key stored in the DB to an icon component. */
const ICON_REGISTRY: Record<string, IconComponent> = {
  sun: SunIcon,
  moon: MoonIcon,
  refresh: RefreshIcon,
  phone: PhoneIcon,
  chat: ChatIcon,
  smartphone: SmartphoneIcon,
  utensils: UtensilsIcon,
  bed: BedIcon,
  car: CarIcon,
  'shield-check': ShieldCheckIcon,
  'heart-pulse': HeartPulseIcon,
  shirt: ShirtIcon,
  calendar: CalendarIcon,
  gift: GiftIcon,
  clock: ClockIcon,
  rupee: RupeeIcon,
  'graduation-cap': GraduationCapIcon,
  'trending-up': TrendingUpIcon,
};

export function iconFor(key: string | null | undefined): IconComponent | undefined {
  return key ? ICON_REGISTRY[key] : undefined;
}
