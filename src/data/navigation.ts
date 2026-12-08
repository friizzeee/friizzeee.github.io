/**
 * Les ancres de l'accueil : les chapitres du premier écran (components/home/Hero.astro) et le pied de page.
 */

export interface NavItem {
  label: string;
  href: string;
}

export const navigation: NavItem[] = [
  { label: 'Montage', href: '/#montage' },
  { label: 'Clipping', href: '/#clipping' },
  { label: 'Tarifs', href: '/#tarifs' },
  { label: 'Contact', href: '/#contact' },
];
