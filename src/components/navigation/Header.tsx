import { HeroNavbar } from '../homepage/Hero/HeroNavbar';

interface HeaderProps {
  onOpenMenu: () => void;
  isMenuOpen: boolean;
}

export function Header(_props: HeaderProps) {
  return <HeroNavbar />;
}
