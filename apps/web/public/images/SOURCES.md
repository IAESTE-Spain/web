# Image sources

Provenance for everything under `public/images/`. None of these files carry
embedded metadata (stripped on export); this file is the record instead.

## Real photographs

Downloaded from the previous iaeste.es site, resized to at most 600px on the
long side, re-encoded as JPEG and stripped of EXIF data. These are the same
testimonial photos the previous site published for these three people.

| File                               | Source                                                                                       |
| ---------------------------------- | -------------------------------------------------------------------------------------------- |
| `experience-irene.jpg`             | https://iaeste.es/wp-content/uploads/2024/12/Irene.jpg (via `experiencias` page)             |
| `experience-blanca.jpg`            | https://iaeste.es/wp-content/uploads/2024/12/Blanca-933x1024.jpg (via `experiencias`)        |
| `experience-valencia-delegate.jpg` | https://iaeste.es/wp-content/uploads/2024/12/Xosep-edited-1024x1024.png (via `experiencias`) |

Other images referenced in the old site's markup were either decorative
icons, the IAESTE Spain logo (already available as vector art under
`public/brand/`), or generic stock photography (confirmed by embedded EXIF
descriptions such as "Diverse group of friends having fun smiling outdoor in
summer day"), and were not reused here.

## Generated placeholders

Everything named `placeholder-*.jpg` is produced locally by
`apps/web/scripts/generate-placeholders.mjs`: a radial gradient built from
the brand's navy/blue tokens (`packages/ui/src/styles/theme.css`) with a
faint IAESTE emblem watermark, rendered with `sharp`. They fill hero bands,
card covers and section slots where no real photograph is available yet, and
are intentionally abstract so they read as a placeholder rather than
finished photography. Re-run the script to regenerate all of them.

| File                        | Used for                                      |
| --------------------------- | --------------------------------------------- |
| `placeholder-hero-1.jpg`    | Home page hero band                           |
| `placeholder-hero-2.jpg`    | Home page closing call-to-action band         |
| `placeholder-hero-3.jpg`    | About and privacy page heroes                 |
| `placeholder-hero-4.jpg`    | Students and get-involved page heroes         |
| `placeholder-hero-5.jpg`    | Companies and universities page heroes        |
| `placeholder-card-1.jpg`    | Blog post cover ("How the exchange works")    |
| `placeholder-card-2.jpg`    | Blog post cover ("What a local committee is") |
| `placeholder-card-3.jpg`    | Sample event cover (information session)      |
| `placeholder-card-4.jpg`    | Sample event cover (online talk)              |
| `placeholder-section-1.jpg` | About page, "What we do" section              |

## CMS seed

`apps/cms/src/seed/media.ts` uploads the generated placeholders above as
`media` documents and attaches them to the seeded pages and example content,
so a freshly seeded CMS shows images too. The three real photographs are
uploaded only for the testimonials they came with, which the seed keeps as
drafts until each person's consent is on file.
