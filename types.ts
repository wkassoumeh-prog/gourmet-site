
export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface MenuItem {
  name: string;
  category: string;
  description: string;
  price?: string;
}

export enum SectionId {
  Home = 'home',
  About = 'ueber-uns',
  Services = 'leistungen',
  Menu = 'speisen',
  Contact = 'kontakt',
  Datenschutz = 'datenschutz'
}
