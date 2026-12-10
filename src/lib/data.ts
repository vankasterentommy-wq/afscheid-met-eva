import { requestWithMetadata } from '@tinacms/astro';
import client from '../../tina/__generated__/client';
import type { Lang } from './i18n';

/** Pagina uit content/pages/<slug>.json, of content/pages/en/<slug>.json voor Engels (primaire Tina-form). */
export const getPage = (slug: string, lang: Lang = 'nl') =>
  requestWithMetadata(client.queries.pagina({ relativePath: lang === 'en' ? `en/${slug}.json` : `${slug}.json` }), {
    priority: 'primary',
  });

const haalSettings = (bestand: string) =>
  requestWithMetadata(client.queries.instellingen({ relativePath: bestand }));

/** Alleen ingevulde tekstvelden overnemen (lege Engelse velden vallen terug op het Nederlands). */
const ingevuld = <T extends object>(o?: T | null): Partial<T> =>
  Object.fromEntries(Object.entries(o ?? {}).filter(([, v]) => v !== null && v !== undefined && v !== '')) as Partial<T>;

/**
 * Instellingen uit content/settings/site.json (Nederlands).
 * Engels: site-en.json voor de teksten; telefoon, e-mail, adres en bedrijfsgegevens
 * komen altijd uit de Nederlandse instellingen, zodat Eva die op één plek bijhoudt.
 */
export const getSettings = async (lang: Lang = 'nl') => {
  const nl = await haalSettings('site.json');
  if (lang === 'nl') return nl;
  const en = await haalSettings('site-en.json');
  const n = nl.data.instellingen;
  const e = en.data.instellingen;
  if (n && e) {
    const vertaalbaar = ingevuld({ werkgebied: e.contact?.werkgebied, bereikbaar: e.contact?.bereikbaar, functie: e.contact?.functie });
    e.contact = { ...(n.contact ?? {}), ...vertaalbaar } as typeof e.contact;
    e.bedrijf = n.bedrijf;
  }
  return en;
};

export type PageResult = Awaited<ReturnType<typeof getPage>>;
export type SettingsResult = Awaited<ReturnType<typeof getSettings>>;
export type PageData = NonNullable<PageResult['data']['pagina']>;
export type Settings = NonNullable<SettingsResult['data']['instellingen']>;
