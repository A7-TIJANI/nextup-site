// Single source of truth for site-wide config (context.md section 7).
// Changing a contact detail = one edit here.

export const site = {
  // TODO(team): confirm the official name — "Next Up" or "Next Up Media" (context.md Q7).
  name: 'Next Up Media',
  nameAr: 'نكست أب ميديا',
  alternateNames: ['Next Up', 'نكست أب'],
  founded: 2025,
  founders: ['Ali Saif', 'Amr Saif', 'Al-Hasan Abdelgawi'],

  email: 'nextupmedia249@gmail.com',
  instagram: 'https://instagram.com/next.upmedia',
  tiktok: 'https://tiktok.com/@nextup_media_',
  whatsappNumber: '201147529412', // international format, no "+"

  // TODO(domain): replace with the real domain when it exists.
  domain: 'https://nextup-media.example',

  // Playbook PDF download stays hidden until the team supplies the file
  // and confirms its prices match the site (context.md section 6).
  showPlaybook: false,
} as const;

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
