export interface NavLink {
  label: string;
  href: string;
}

export interface HeroContent {
  title: string;
  subtitle: string;
  nextRaceLabel: string;
  nextRaceLocation: string;
  nextRaceHref: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  yearLocation: string;
}

export interface HelmetCard {
  id: string;
  name: string;
  year: string;
  baseImage: string;
  hoverImage: string;
}

export interface Partner {
  name: string;
  logo: string;
  href?: string;
}

export interface SocialLink {
  platform: string;
  href: string;
  label: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}
