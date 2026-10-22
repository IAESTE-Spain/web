# Fonts for social cards

`next/og` (Satori) cannot read WOFF2, so the Open Graph route, the post maker, the logo generator and `scripts/build-brand-images.ts` read these WOFF files from disk. They are Jost, the face the site loads through `next/font`, in weights 300, 400, 500, 600 and 700 and in 300 and 400 italic, Latin subset (which covers Spanish and Catalan).

Jost is licensed under the SIL Open Font License 1.1; see `jost.LICENSE.txt`. Taken from the Fontsource package `@fontsource/jost@5.3.0`.
