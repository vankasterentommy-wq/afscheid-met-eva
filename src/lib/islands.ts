/**
 * Bewerkbare regio's voor Tina visual editing. De bridge haalt bij elke wijziging
 * in /admin de betreffende regio opnieuw op via /tina-island/<naam>.
 * Parameter "lang" (nl/en) bepaalt welke taalversie wordt opgehaald.
 */
import type { IslandRegistry } from '@tinacms/astro/experimental';
import Blocks from '../components/blocks/Blocks.astro';
import Header from '../components/layout/Header.astro';
import Footer from '../components/layout/Footer.astro';
import Mbar from '../components/layout/Mbar.astro';
import { getPage, getSettings, type PageResult, type SettingsResult } from './data';
import { trackingAan } from './tracking';
import type { Lang } from './i18n';

const settingsOf = (d: unknown) => (d as SettingsResult | undefined)?.data?.instellingen ?? null;
const taal = (params: URLSearchParams): Lang => (params.get('lang') === 'en' ? 'en' : 'nl');

export const islands: IslandRegistry = {
  page: {
    fetch: async (_req, params) => {
      const lang = taal(params);
      const [page, settings] = await Promise.all([getPage(params.get('slug') ?? 'home', lang), getSettings(lang)]);
      return { page, settings };
    },
    component: Blocks,
    wrapper: { tag: 'main' },
    propsFromData: (d, params) => {
      const x = d as { page?: PageResult; settings?: SettingsResult };
      return { page: x.page?.data?.pagina ?? null, settings: x.settings?.data?.instellingen ?? null, lang: taal(params) };
    },
  },
  header: {
    fetch: (_req, params) => getSettings(taal(params)),
    component: Header,
    wrapper: { tag: 'header', className: 'bar' },
    propsFromData: (d, params) => ({ settings: settingsOf(d), path: params.get('path') ?? '/' }),
  },
  footer: {
    fetch: (_req, params) => getSettings(taal(params)),
    component: Footer,
    wrapper: { tag: 'footer' },
    propsFromData: (d, params) => ({ settings: settingsOf(d), cookies: trackingAan, lang: taal(params) }),
  },
  mbar: {
    fetch: (_req, params) => getSettings(taal(params)),
    component: Mbar,
    wrapper: { tag: 'div', className: 'mbar' },
    propsFromData: (d) => ({ settings: settingsOf(d) }),
  },
};
