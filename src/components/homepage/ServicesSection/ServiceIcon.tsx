import {
  BookOpen,
  Globe,
  Handshake,
  Home,
  Package,
  SlidersHorizontal,
  Sprout,
  Users,
} from 'lucide-react';
import type { ServiceItem } from './servicesData';

interface ServiceIconProps {
  type: ServiceItem['icon'];
}

function DroneOutlineIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <ellipse cx="7.5" cy="8.5" rx="4.5" ry="1.6" />
      <ellipse cx="24.5" cy="8.5" rx="4.5" ry="1.6" />
      <ellipse cx="7.5" cy="23.5" rx="4.5" ry="1.6" />
      <ellipse cx="24.5" cy="23.5" rx="4.5" ry="1.6" />
      <path d="M8.5 10.2L13 13.8M23.5 10.2L19 13.8M8.5 21.8L13 18.2M23.5 21.8L19 18.2" />
      <rect x="12.5" y="13" width="7" height="6" rx="2.2" />
      <circle cx="16" cy="16" r="1.2" />
    </svg>
  );
}

export function ServiceIcon({ type }: ServiceIconProps) {
  switch (type) {
    case 'sprout':
      return <Sprout size={26} strokeWidth={1.65} aria-hidden="true" />;
    case 'home':
      return <Home size={25} strokeWidth={1.65} aria-hidden="true" />;
    case 'book':
      return <BookOpen size={25} strokeWidth={1.65} aria-hidden="true" />;
    case 'users':
      return <Users size={25} strokeWidth={1.65} aria-hidden="true" />;
    case 'globe':
      return <Globe size={25} strokeWidth={1.65} aria-hidden="true" />;
    case 'handshake':
      return <Handshake size={25} strokeWidth={1.65} aria-hidden="true" />;
    case 'sliders':
      return <SlidersHorizontal size={25} strokeWidth={1.65} aria-hidden="true" />;
    case 'drone':
      return <DroneOutlineIcon />;
    case 'package':
      return <Package size={25} strokeWidth={1.65} aria-hidden="true" />;
    default:
      return <Sprout size={26} strokeWidth={1.65} aria-hidden="true" />;
  }
}
