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

## Stock photographs

The `stock-*.jpg` files come from Pexels and are used under the Pexels licence
(https://www.pexels.com/license/): free for commercial use, no permission
needed, attribution appreciated but not required. Each one is credited to its
photographer in `packages/content-seed/src/images.ts` or, for the image
library, `image-library.ts` next to it, which the CMS stores
as the image's credit. Downloaded at 2400px wide, resized (2400px for heroes,
2000px for the image library, 1200px for cards), re-encoded as JPEG and
stripped of EXIF data; portrait originals were cropped to 3:2 around their
centre. The ones marked "CMS image library" are not used by the starting
content: the CMS seed uploads them so editors have photos to pick for new
pages and posts.

| File                               | Photographer       | Pexels photo                           | Used for                                   |
| ---------------------------------- | ------------------ | -------------------------------------- | ------------------------------------------ |
| `stock-students-reading-map.jpg`   | Vitaly Gariev      | https://www.pexels.com/photo/36729290/ | Home page hero                             |
| `stock-travellers-pointing.jpg`    | Ketut Subiyanto    | https://www.pexels.com/photo/4881134/  | Home page closing call-to-action band      |
| `stock-student-group-outdoors.jpg` | Marwen Larafa      | https://www.pexels.com/photo/37755984/ | About page hero                            |
| `stock-workshop-robot.jpg`         | Mikhail Nilov      | https://www.pexels.com/photo/9242834/  | Students page hero                         |
| `stock-engineer-3d-printer.jpg`    | Yusuf Çelik        | https://www.pexels.com/photo/32213229/ | Home page, companies card                  |
| `stock-students-on-bridge.jpg`     | RDNE Stock project | https://www.pexels.com/photo/7683615/  | About page, "Who we are" section           |
| `stock-backpackers-laughing.jpg`   | Ketut Subiyanto    | https://www.pexels.com/photo/4881136/  | Home page, students card                   |
| `stock-engineer-lab-equipment.jpg` | ThisIsEngineering  | https://www.pexels.com/photo/3862635/  | Companies page hero                        |
| `stock-departures-board.jpg`       | Ketut Subiyanto    | https://www.pexels.com/photo/4907180/  | Post cover, how the exchange works         |
| `stock-students-writing.jpg`       | MART PRODUCTION    | https://www.pexels.com/photo/8472871/  | Post cover, the campaign calendar          |
| `stock-lecture-hall.jpg`           | Yan Krukau         | https://www.pexels.com/photo/8199168/  | Post cover, the auction                    |
| `stock-students-tablet.jpg`        | RDNE Stock project | https://www.pexels.com/photo/7683743/  | Post cover, what it costs                  |
| `stock-students-round-table.jpg`   | RDNE Stock project | https://www.pexels.com/photo/7683902/  | Post cover, what a local committee is      |
| `stock-workshop-mentor.jpg`        | Mikhail Nilov      | https://www.pexels.com/photo/9242850/  | Post cover, hosting a student              |
| `stock-airport-lounge.jpg`         | Ketut Subiyanto    | https://www.pexels.com/photo/4901943/  | Post cover, from acceptance to coming home |
| `stock-vintage-lab.jpg`            | Suzy Hazelwood     | https://www.pexels.com/photo/18005346/ | Post cover, the history of IAESTE          |
| `stock-library-trio.jpg`           | Yan Krukau         | https://www.pexels.com/photo/8199602/  | CMS image library                          |
| `stock-library-group.jpg`          | Yan Krukau         | https://www.pexels.com/photo/8199558/  | Universities page hero                     |
| `stock-students-park.jpg`          | Zen Chung          | https://www.pexels.com/photo/5537982/  | CMS image library                          |
| `stock-lab-microscopes.jpg`        | Rakib hosan        | https://www.pexels.com/photo/40117751/ | CMS image library                          |
| `stock-chemistry-lab.jpg`          | Mehmet BALCI       | https://www.pexels.com/photo/30349990/ | CMS image library                          |
| `stock-workshop-team.jpg`          | Mikhail Nilov      | https://www.pexels.com/photo/9242822/  | CMS image library                          |
| `stock-soldering-mentor.jpg`       | khezez \| خزاز     | https://www.pexels.com/photo/34007252/ | CMS image library                          |
| `stock-campus-group.jpg`           | RDNE Stock project | https://www.pexels.com/photo/7683731/  | Committees page hero                       |
| `stock-campus-ledge.jpg`           | George Pak         | https://www.pexels.com/photo/7972963/  | CMS image library                          |
| `stock-campus-walk.jpg`            | RDNE Stock project | https://www.pexels.com/photo/7683890/  | CMS image library                          |
| `stock-soldering.jpg`              | Mikhail Nilov      | https://www.pexels.com/photo/9241770/  | CMS image library                          |
| `stock-campus-laughing.jpg`        | RDNE Stock project | https://www.pexels.com/photo/7683897/  | Get-involved page hero                     |
| `stock-students-stairs.jpg`        | Yan Krukau         | https://www.pexels.com/photo/8199218/  | CMS image library                          |
| `stock-students-glass-roof.jpg`    | Zen Chung          | https://www.pexels.com/photo/5538592/  | CMS image library                          |
| `stock-students-archive.jpg`       | Antoni Shkraba     | https://www.pexels.com/photo/6609376/  | CMS image library                          |
| `stock-lab-colleagues.jpg`         | Yusuf Çelik        | https://www.pexels.com/photo/31367492/ | CMS image library                          |
| `stock-architecture-model.jpg`     | Yusuf Çelik        | https://www.pexels.com/photo/31120859/ | CMS image library                          |
| `stock-model-making.jpg`           | Roxanne Minnish    | https://www.pexels.com/photo/4499431/  | CMS image library                          |
| `stock-students-steps.jpg`         | Keira Burton       | https://www.pexels.com/photo/6147219/  | CMS image library                          |
| `stock-students-street.jpg`        | Keira Burton       | https://www.pexels.com/photo/6147076/  | CMS image library                          |
| `stock-hikers-selfie.jpg`          | Vitaly Gariev      | https://www.pexels.com/photo/36729393/ | Experiences page hero                      |
| `stock-students-reading.jpg`       | Yan Krukau         | https://www.pexels.com/photo/8199763/  | CMS image library                          |
| `stock-study-table.jpg`            | Andy Barbour       | https://www.pexels.com/photo/6684506/  | CMS image library                          |

`iaeste-teacher-students.jpg`, the home page's universities card, is the
brand guide's IAESTE photo (`public/brand/files/iaeste-photo.jpg`) resized to
1200px.

## Generated placeholders

`placeholder-card-3.jpg` and `placeholder-card-4.jpg` are produced locally by
`apps/web/scripts/generate-placeholders.mjs`: a radial gradient built from
the brand's navy/blue tokens (`packages/ui/src/styles/theme.css`) with a
faint IAESTE emblem watermark, rendered with `sharp`. They cover the example
events and team members, and the intern stories published without a photo,
and are intentionally abstract so they read as a placeholder rather than
finished photography. Re-run the script to regenerate them.

## CMS seed

`packages/content-seed/src/images.ts` lists the images the starting content
uses; the six portraits are listed with their testimonials in
`experiences.ts` next to it, and the intern photos with their stories in
`intern-stories.json`. `apps/cms/src/seed/media.ts` uploads them as
`media` documents and attaches them to the seeded pages and content, and the
web fixtures link to the same files, so a freshly seeded CMS and the fixture
content show the same pictures.
