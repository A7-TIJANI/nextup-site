// Single source of truth for site-wide config (context.md section 7).
// Changing a contact detail = one edit here.

export const site = {
  name: 'Next Up',
  nameAr: 'نكست أب',
  founded: 2025,
  founders: ['Ali Saif', 'Amr Saif', 'Al-Hasan Abdelgawi'],

  email: 'nextupmedia249@gmail.com',
  instagram: 'https://instagram.com/next.upmedia',
  tiktok: 'https://tiktok.com/@nextup_media_',
  whatsappNumber: '201147529412', // international format, no "+"

  // Set to true only after management approves the Privacy Policy text and a legal
  // reviewer has checked it. It publishes the text and allows the form on the live site.
  privacyApproved: true as boolean,

  // Playbook download button renders only when this is not empty.
  // Turn it on only when the playbook's prices match the site.
  playbookUrl: '' as string,

  // About page group photo. Empty = triangle-pattern placeholder.
  // Put the file in src/assets/ and write its path, e.g. 'src/assets/about/team.jpg'.
  aboutPhoto: 'src/assets/about/team.jpg' as string,
} as const;

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
