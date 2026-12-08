// Site-wide settings. Edit values here; nothing else needs to change.
// Empty strings mean "not set": the matching button, link or script hides itself.

export const site = {
  name: 'Tumuluri Shashank',
  shortName: 'Shashank',
  url: 'https://tumulurishashank.com',
  email: 'hi@tumulurishashank.com',

  // One sentence for search results and link previews.
  description:
    'Final-year ECE student at CBIT Hyderabad working on FPGAs, RTL design and verification.',

  // For search engines only (structured data on the home page). Not shown on
  // the site. Use the college's full official name here if you prefer.
  college: 'CBIT Hyderabad',
  knowsAbout: ['FPGAs', 'RTL design', 'Design verification'],

  // Shown under the name on the home page.
  about:
    "Final-year ECE at CBIT Hyderabad. I work on FPGAs, RTL design and verification, and I'm learning to make hardware fast enough for trading systems. Outside the lab I ride, lift, travel and volunteer.",

  // Shown under the heading on /life/.
  lifeIntro:
    'Outside engineering I like eating good food, travelling and coming across the most unique, unexpected things. My favourite pastime is roaming the streets on the bike with friends, talking to people and trying things I never imagined would exist. I love adventure sports too.',

  // Shown under the heading on /writing/. Wording is from the approved design.
  writingIntro: 'Notes on FPGAs, verification and PCB design, written on Hashnode.',

  links: {
    github: 'https://github.com/ShashankT-ECE',
    githubHandle: 'ShashankT-ECE',
    linkedin: 'https://www.linkedin.com/in/shashank-tumuluri',
    x: 'https://x.com/ShashankT_17',
    hashnode: 'https://hashnode.com/@tshashank',
  },

  // Resume. Put the PDF at public/resume.pdf. The "Download resume" button
  // appears only when that file exists.
  resumePath: '/resume.pdf',

  // Video resume. Paste the YouTube link here when it is ready. Empty hides the button.
  videoResumeUrl: '',

  hashnode: {
    username: 'tshashank',
    // Address of the blog once one exists, e.g. 'tshashank.hashnode.dev' or a
    // custom domain, with no https:// and no path. Used to read the blog's free
    // public RSS feed at build time. Empty skips the feed.
    blogHost: '',
  },

  // Cloudflare Web Analytics token. Empty means no analytics script at all.
  // Can also be set with the PUBLIC_CF_ANALYTICS_TOKEN environment variable.
  analyticsToken: '',
} as const;

// Top bar order is fixed by the design.
export const nav = [
  { label: 'Work', href: '/work/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Academics', href: '/academics/' },
  { label: 'Achievements', href: '/achievements/' },
  { label: 'Life', href: '/life/' },
  { label: 'Writing', href: '/writing/' },
  { label: 'Contact', href: '/contact/' },
] as const;

export type NavKey = 'work' | 'projects' | 'academics' | 'achievements' | 'life' | 'writing' | 'contact';

// The three Life pages, in the order the design shows them.
export const lifePages = [
  { key: 'volunteering', label: 'Volunteering', href: '/life/volunteering/', line: 'NSS, Toastmasters, IETE' },
  { key: 'fitness', label: 'Fitness', href: '/life/fitness/', line: 'Transformation and PRs' },
  { key: 'travel', label: 'Travel', href: '/life/travel/', line: 'Bike and places' },
] as const;

// Project filter chips, in the order the design shows them.
export const projectTags = ['FPGA', 'VLSI', 'AI tooling', 'Embedded'] as const;
