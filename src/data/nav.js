// One list of destinations for every navigation surface (menubar, Start menu, bottom bar),
// so labels never drift. `file` is a secondary, decorative label in the Start menu.
// Home sections link as `/#id` so they work from every page.
/**
 * `label` is the full name (Start menu); `short` replaces it in the menubar and bottom bar,
 * `bar` in the bottom bar only.
 * @type {{ id: string; label: string; short?: string; bar?: string; href: string; icon: import('../components/Icon.astro').IconName; file: string; extra?: boolean }[]}
 */
export const destinations = [
  { id: 'home', label: 'Home', href: '/', icon: 'home', file: '~/' },
  { id: 'about', label: 'About me', short: 'About', href: '/#about', icon: 'about', file: 'about.exe' },
  { id: 'experience', label: 'Experience', href: '/#experience', icon: 'career', file: 'career.log' },
  { id: 'stack', label: 'Tech stack', short: 'Stack', href: '/#stack', icon: 'stack', file: 'skills.dll', extra: true },
  { id: 'projects', label: 'Projects', bar: 'Work', href: '/projects/', icon: 'projects', file: 'projects/' },
  { id: 'writing', label: 'Writing', href: '/blog/', icon: 'writing', file: 'writing/' },
  { id: 'source', label: 'Open source', href: '/#source', icon: 'source', file: 'source/', extra: true },
  { id: 'beyond', label: 'Beyond the code', short: 'Beyond', href: '/#beyond', icon: 'beyond', file: 'beyond/', extra: true },
  { id: 'contact', label: 'Say hello', short: 'Contact', href: '/#contact', icon: 'contact', file: 'contact.bat' },
];

/** Bottom bar on phones and tablets; everything else lives in the Start menu. */
export const bottomBar = ['home', 'projects', 'writing', 'contact'];

export const resume = { href: '/Ronen_Mars_CV_frontend-upgraded.pdf', label: 'Download résumé' };
