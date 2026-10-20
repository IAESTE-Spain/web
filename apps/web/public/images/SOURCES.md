# Image sources

Provenance for everything under `public/images/`. None of these files carry
embedded metadata (stripped on export); this file is the record instead.

## Real photographs

Downloaded from the previous iaeste.es site, resized to at most 600px on the
long side, re-encoded as JPEG and stripped of EXIF data. These are the same
testimonial photos the previous site published next to each person's text on
its `experiencias` page. The page printed no names for four of them; the
first names the site uses come from these file names.

| File                     | Source                                                                     |
| ------------------------ | -------------------------------------------------------------------------- |
| `experience-irene.jpg`   | https://iaeste.es/wp-content/uploads/2024/12/Irene.jpg                     |
| `experience-poyatos.jpg` | https://iaeste.es/wp-content/uploads/2024/12/Poyatos-edited-2.jpg          |
| `experience-javi.jpg`    | https://iaeste.es/wp-content/uploads/2024/12/Javi_2.0-edited-1024x1024.jpg |
| `experience-naty.jpg`    | https://iaeste.es/wp-content/uploads/2024/12/Naty-edited-640x1024.jpg      |
| `experience-blanca.jpg`  | https://iaeste.es/wp-content/uploads/2024/12/Blanca-933x1024.jpg           |
| `experience-xosep.jpg`   | https://iaeste.es/wp-content/uploads/2024/12/Xosep-edited-1024x1024.png    |

Other images referenced in the old site's markup were either decorative
icons, the IAESTE Spain logo (already available as vector art under
`public/brand/`), or generic stock photography (confirmed by embedded EXIF
descriptions such as "Diverse group of friends having fun smiling outdoor in
summer day"), and were not reused here.

## Intern stories from iaeste.org

The `intern-*.jpg` files are the photos interns published with their stories
on https://iaeste.org/student-testimonials, one per story, resized to at most
800px on the long side, re-encoded as JPEG and stripped of EXIF data. Each
file is named after its story's address there (`intern-<story>.jpg` for
`/student-testimonials/<story>`), and `packages/content-seed/src/intern-stories.json`
holds the story it belongs to. Stories published there without a photo use
`placeholder-card-4.jpg`.

## IAESTE Lleida

Photographs, the committee's own logo and its supporters' logos from IAESTE
LC Lleida's own site
(iaestelleida.cat), used on the committee's site with the committee's
permission. Photos re-encoded without EXIF data; logos resized to at most
1200px wide.

| File                               | Source on the committee's site                 |
| ---------------------------------- | ---------------------------------------------- |
| `lleida-hero.webp`                 | Home page hero                                 |
| `lleida-assembly-2024.webp`        | `team/ago-2024.webp`, 2024 general assembly    |
| `lleida-assembly-dinner-2024.webp` | `team/sopar-ago-2024.webp`, assembly dinner    |
| `lleida-auction-dinner.webp`       | `team/sopar-subhasta.webp`, auction dinner     |
| `lleida-auction-zaragoza.webp`     | `team/subhasta-zaragoza.webp`, Zaragoza        |
| `lleida-joan-cabos.jpg`            | `factory-data/joan.jpeg`, Factory Data's CEO   |
| `logo-udl.png`                     | `collaborators/udl.png`, Universitat de Lleida |
| `logo-alumni-udl.png`              | `collaborators/alumni.png`, Alumni UdL         |
| `logo-diputacio-lleida.png`        | `collaborators/diputacio.png`                  |
| `logo-paeria.png`                  | `collaborators/ajuntament.png`, la Paeria      |
| `lleida-logo-on-dark.png`          | `brand/wordmark-horizontal-white.png`          |
| `lleida-logo-on-light.png`         | `brand/wordmark-horizontal-navy.png`           |
| `lleida-icon.png`                  | `brand/icon-navy.png`, the square mark         |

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
| `placeholder-hero-3.jpg`    | About page hero                               |
| `placeholder-hero-4.jpg`    | Students and get-involved page heroes         |
| `placeholder-hero-5.jpg`    | Companies and universities page heroes        |
| `placeholder-card-1.jpg`    | Blog post cover ("How the exchange works")    |
| `placeholder-card-2.jpg`    | Blog post cover ("What a local committee is") |
| `placeholder-card-3.jpg`    | Sample event cover (information session)      |
| `placeholder-card-4.jpg`    | Sample event cover (online talk)              |
| `placeholder-section-1.jpg` | About page, "What we do" section              |

## CMS seed

`packages/content-seed/src/images.ts` lists the images the starting content
uses; the six portraits are listed with their testimonials in
`experiences.ts` next to it, and the intern photos with their stories in
`intern-stories.json`. `apps/cms/src/seed/media.ts` uploads them as
`media` documents and attaches them to the seeded pages and content, and the
web fixtures link to the same files, so a freshly seeded CMS and the fixture
content show the same pictures.
