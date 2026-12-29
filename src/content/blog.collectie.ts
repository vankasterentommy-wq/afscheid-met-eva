// Blogcollectie: één Markdown-bestand per artikel in src/content/blog/. De bestandsnaam is het adres.
// Geplaatst en ingepland via het blogportaal van JAVAKA; tonen: false = (nog) niet op de site.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/blog' }),
  schema: z.object({
    titel: z.string(),
    /** Paginatitel voor Google (max. ~60 tekens); leeg = titel + bedrijfsnaam. */
    seoTitel: z.string().optional(),
    /** Meta description (max. ~155 tekens). */
    omschrijving: z.string().max(170),
    intro: z.string(),
    /** Kort antwoord bovenaan (2 tot 5 punten). */
    kort: z.array(z.string()).min(2).max(5),
    categorie: z.string().default(''),
    datum: z.coerce.date(),
    bijgewerkt: z.coerce.date().optional(),
    faq: z.array(z.object({ vraag: z.string(), antwoord: z.string() })).default([]),
    tonen: z.boolean().default(true),
  }),
});
