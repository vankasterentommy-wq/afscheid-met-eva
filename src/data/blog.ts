// Instellingen van de blog (blog op maat, gebaseerd op de blogmodule van JAVAKA). Het portaal van JAVAKA
// leest `site` en `pad` en zet nieuwe artikelen in src/content/blog/. De site gebruikt adressen zonder slash
// aan het eind (/blog, /blog/<artikel>); het pad staat hier toch met slashes, zoals het portaal het verwacht.
export const blog = {
  /** Sitecode in het blogportaal (voor de teller van gelezen blogs). */
  site: 'afscheid-met-eva',
  /** Adres van het overzicht, met / aan begin en eind. */
  pad: '/blog/',
  /** Naam in menu, kruimelpad en schema. */
  naam: 'Blog',
  /** Kop en inleiding van het overzicht. */
  titel: 'Blog',
  intro: 'Uitleg en antwoorden op vragen die ik vaak krijg over overlijden, de uitvaart en afscheid nemen.',
  /** Paginatitel en meta description van het overzicht. */
  seoTitel: 'Blog | Afscheid met Eva',
  omschrijving: 'Uitleg en antwoorden op veelgestelde vragen over overlijden, de uitvaart en afscheid nemen, van uitvaartverzorger Eva in Best.',
  /** Naam van het bedrijf (auteur en uitgever in het schema). */
  bedrijf: 'Afscheid met Eva',
  /** Slotblok onder elk artikel: één duidelijke vervolgstap. */
  actie: { titel: 'Liever persoonlijk even overleggen?', knop: 'Neem contact op', href: '/contact' },
};
