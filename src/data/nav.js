// The primary navigation (Figma Nav/Desktop 24:74, menu 105:837), one list for desktop and the mobile menu.
// Home sections link as `/#id` so they work from every page.
// Workshop (/workshop/) joins the list when its page ships (Phase 2).
/** @type {{ id: string; label: string; href: string }[]} */
export const destinations = [
  { id: 'projects', label: 'Projects', href: '/projects/' },
  { id: 'writing', label: 'Writing', href: '/blog/' },
  { id: 'experience', label: 'Experience', href: '/#experience' },
];

export const resume = { href: '/Ronen_Mars_CV_frontend-upgraded.pdf', label: 'Download résumé' };
