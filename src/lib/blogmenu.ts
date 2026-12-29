/**
 * Het menu-item naar de blog (in Tina: link "/blog") staat alleen in het menu als er minstens één zichtbaar artikel is.
 * Leest de Markdown-bestanden direct (import.meta.glob), zodat dit ook werkt in de Tina-functie die de header opnieuw rendert.
 */
import { blog } from '../data/blog';

const artikelen = import.meta.glob<{ frontmatter: { tonen?: boolean } }>('../content/blog/*.md', { eager: true });
export const blogHeeftArtikelen = Object.values(artikelen).some((a) => a.frontmatter.tonen !== false);

const blogLink = blog.pad.replace(/\/$/, '');
/** Is dit menu-item de link naar de blog? */
export const isBlogLink = (link: string | null | undefined) => (link ?? '').replace(/\/$/, '') === blogLink;

/** Pagina's van de blog zijn alleen in het Nederlands. */
export const isBlogPad = (path: string) => path === blogLink || path.startsWith(`${blogLink}/`);
