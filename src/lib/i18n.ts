/**
 * Twee talen: Nederlands (standaard, zonder voorvoegsel) en Engels (onder /en).
 * De Engelse inhoud staat in content/pages/en/<nl-slug>.json en content/settings/site-en.json.
 * Het bestand heet hetzelfde als de Nederlandse pagina; de URL is Engels (zie EN_SLUGS).
 */
export type Lang = 'nl' | 'en';

/** Nederlandse slug (= bestandsnaam) → Engelse URL-slug. Niet in de lijst = zelfde slug. */
export const EN_SLUGS: Record<string, string> = {
  home: '',
  'overlijden-melden': 'report-a-death',
  'uitvaart-regelen': 'arranging-a-funeral',
  kosten: 'costs',
  'voor-overlijden': 'planning-ahead',
  'over-eva': 'about-eva',
  contact: 'contact',
  bedankt: 'thank-you',
  privacy: 'privacy',
};

export const enSlug = (nl: string): string => EN_SLUGS[nl] ?? nl;
export const nlSlugFromEn = (en: string): string =>
  Object.keys(EN_SLUGS).find((k) => EN_SLUGS[k] === en) ?? en;

export const langOf = (path: string): Lang => (/^\/en(\/|\.html$|$)/.test(path) ? 'en' : 'nl');

/** URL-pad van een pagina (op Nederlandse slug) in de gevraagde taal. */
export const pathFor = (nlSlug: string, lang: Lang): string => {
  if (lang === 'nl') return nlSlug === 'home' ? '/' : `/${nlSlug}`;
  const s = enSlug(nlSlug);
  return s ? `/en/${s}` : '/en';
};

/** Nederlandse slug bij een URL-pad, bv. "/en/costs" → "kosten", "/" → "home". */
export const slugOfPath = (path: string): string => {
  const p = path.replace(/\.html$/, '').replace(/\/$/, '');
  if (langOf(p) === 'en') {
    const s = p.replace(/^\/en\/?/, '');
    return s ? nlSlugFromEn(s) : 'home';
  }
  return p.replace(/^\//, '') || 'home';
};

/** Dezelfde pagina in de andere taal. De blog is alleen Nederlands: daar wordt het de Engelse homepage. */
export const altPath = (path: string): string =>
  /^\/blog(\/|$)/.test(path) ? pathFor('home', 'en') : pathFor(slugOfPath(path), langOf(path) === 'en' ? 'nl' : 'en');

/** Vaste teksten in de code (de rest komt uit Tina). */
const T = {
  nl: {
    naarInhoud: 'Naar de inhoud',
    naarHome: 'Afscheid met Eva – naar home',
    belEva: 'Bel Eva',
    menuOpen: 'Menu openen',
    menuSluit: 'Menu sluiten',
    hoofdmenu: 'Hoofdmenu',
    leesVerder: 'Lees verder',
    minderTonen: 'Minder tonen',
    sluiten: 'Sluiten',
    nietInvullen: 'Niet invullen',
    kaart: 'Kaart',
    cookiemelding: 'Cookiemelding',
    andereTaal: 'English',
    andereTaalKort: 'EN',
    titel: 'Afscheid met Eva – uitvaartzorg in Best',
    omschrijving: 'Uitvaartverzorger in Best en omgeving. Register Uitvaartverzorger, dag en nacht bereikbaar.',
    ogLocale: 'nl_NL',
  },
  en: {
    naarInhoud: 'Skip to content',
    naarHome: 'Afscheid met Eva – home',
    belEva: 'Call Eva',
    menuOpen: 'Open menu',
    menuSluit: 'Close menu',
    hoofdmenu: 'Main menu',
    leesVerder: 'Read more',
    minderTonen: 'Show less',
    sluiten: 'Close',
    nietInvullen: 'Do not fill in',
    kaart: 'Map',
    cookiemelding: 'Cookie notice',
    andereTaal: 'Nederlands',
    andereTaalKort: 'NL',
    titel: 'Afscheid met Eva – funeral care in Best',
    omschrijving: 'Funeral director in Best and the surrounding area. Registered funeral director, available day and night.',
    ogLocale: 'en_GB',
  },
} as const;

export const t = (lang: Lang) => T[lang];
