// Central place for contact details. Texts in both languages live in src/i18n.ts.
// Everything marked TODO must be confirmed by Manu before going live.

export const site = {
  name: 'Manuel Stähelin',
  person: 'Manuel Stähelin',
  // TODO: confirm address
  email: 'manuel.staehelin@bluewin.ch',
  // Phone number in international format, e.g. '+41 79 123 45 67'. Leave empty to hide it everywhere.
  phone: '+41 77 457 45 42',
  instagram: 'https://www.instagram.com/manuelstaehelin/',
  // Optional form service (e.g. https://formspree.io/f/xxxx). Empty = the form opens the visitor's mail app.
  formEndpoint: '',
  // TODO: postal address for the Impressum (required by Swiss law for commercial sites)
  address: ['Manuel Stähelin', 'Strasse Nr.', 'PLZ Ort', 'Schweiz'],
  // Regional summit rates (own copy of the SBV PDF in public/docs/)
  summitRatesPdf: 'docs/2026-03-24_Gipfeltarife_de.pdf',
  // Public dates of Manu's courses and tours at Bergpunkt
  // The page adds start=<today> in the browser
  agendaUrl: 'https://bergpunkt.ch/agenda?guides=manuel-staehelin',
};

/** Prefix an internal path with the deploy base path (needed on github.io/<repo>/). */
export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
