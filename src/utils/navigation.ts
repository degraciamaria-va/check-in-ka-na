export type NavSectionId =
  | 'home'
  | 'about'
  | 'experiences'
  | 'rooms'
  | 'amenities'
  | 'our-story'
  | 'reservations'
  | 'sanctuary-match'
  | 'contact';

export const HEADER_NAV_LINKS: Array<{
  id: NavSectionId;
  label: string;
  href: `#${NavSectionId}`;
}> = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experiences', label: 'Experiences', href: '#experiences' },
  { id: 'rooms', label: 'Rooms', href: '#rooms' },
  { id: 'amenities', label: 'Amenities', href: '#amenities' },
  { id: 'our-story', label: 'Our Story', href: '#our-story' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const FOOTER_NAV_LINKS: Array<{
  id: NavSectionId;
  label: string;
  href: `#${NavSectionId}`;
}> = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experiences', label: 'Experiences', href: '#experiences' },
  { id: 'rooms', label: 'Rooms', href: '#rooms' },
  { id: 'reservations', label: 'Reservations', href: '#reservations' },
  { id: 'amenities', label: 'Amenities', href: '#amenities' },
  { id: 'our-story', label: 'Our Story', href: '#our-story' },
  { id: 'sanctuary-match', label: 'Sanctuary Match', href: '#sanctuary-match' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function resolveSectionIdFromHref(href: string): string | null {
  if (!href || !href.startsWith('#')) return null;
  const id = href.slice(1).trim();
  return id.length > 0 ? id : null;
}

export function computeSectionScrollTop(
  elementTopInDocument: number,
  stickyHeaderHeight: number,
  sectionId: string
): number {
  if (sectionId === 'home') return 0;
  return Math.max(0, Math.round(elementTopInDocument - stickyHeaderHeight));
}

export function scrollToSectionById(
  sectionId: string,
  options?: { behavior?: ScrollBehavior; updateHash?: boolean }
): boolean {
  const target = document.getElementById(sectionId);
  if (!target) return false;

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior: ScrollBehavior =
    options?.behavior ?? (prefersReducedMotion ? 'auto' : 'smooth');

  const performScroll = () => {
    const header = document.querySelector('header');
    const topBar = header?.firstElementChild as HTMLElement | null;
    const headerHeight = topBar
      ? Math.ceil(topBar.getBoundingClientRect().height) + 1
      : header
        ? Math.ceil(header.getBoundingClientRect().height)
        : 65;
    const elementTopInDoc = target.getBoundingClientRect().top + window.scrollY;
    const top = computeSectionScrollTop(elementTopInDoc, headerHeight, sectionId);

    window.scrollTo({ top, behavior });

    if (options?.updateHash !== false) {
      const nextHash = `#${sectionId}`;
      if (window.location.hash !== nextHash) {
        try {
          window.history.replaceState(null, '', nextHash);
        } catch {
          // Ignore history errors in sandboxed contexts
        }
      }
    }
  };

  requestAnimationFrame(() => {
    requestAnimationFrame(performScroll);
  });
  return true;
}
