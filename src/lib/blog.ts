// Blog: artikelen ophalen, adressen, leestijd, datums en gerelateerde artikelen.
import { getCollection, type CollectionEntry } from 'astro:content';
import { blog } from '../data/blog';

export type Artikel = CollectionEntry<'blog'>;

/** Zichtbare artikelen, nieuwste eerst. */
export async function artikelen() {
  const lijst = await getCollection('blog', (a) => a.data.tonen);
  return lijst.sort((a, b) => b.data.datum.getTime() - a.data.datum.getTime() || a.data.titel.localeCompare(b.data.titel, 'nl'));
}

/** Adres van het overzicht zoals deze site het schrijft: zonder slash aan het eind (trailingSlash: 'never'). */
export const overzicht = blog.pad.replace(/\/$/, '');

export const url = (a: Artikel) => `${overzicht}/${a.id}`;

/** Leestijd in minuten (ca. 220 woorden per minuut). */
export const leestijd = (a: Artikel) => Math.max(1, Math.round((a.body ?? '').split(/\s+/).filter(Boolean).length / 220));

export const datumTekst = (d: Date) => d.toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Amsterdam' });
export const isoDatum = (d: Date) => d.toISOString().slice(0, 10);

/** Andere artikelen: eerst uit dezelfde categorie, dan de nieuwste. */
export function gerelateerd(a: Artikel, alle: Artikel[], n = 3) {
  const rest = alle.filter((x) => x.id !== a.id);
  const zelfde = a.data.categorie ? rest.filter((x) => x.data.categorie === a.data.categorie) : [];
  return [...zelfde, ...rest.filter((x) => !zelfde.includes(x))].slice(0, n);
}
