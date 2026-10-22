# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- University students across Spain, mostly in engineering, science, architecture and applied arts, who want a paid technical internship abroad. They usually arrive from a social-media post on a phone, know little about IAESTE, and decide in seconds whether to leave their details.
- Students who want to join their university's local committee, or start one where none exists yet.
- Companies in Spain that could host an international technical intern.
- Universities and schools that could become IAESTE member centres or promote the programme to their students.

## Product Purpose

The public site of IAESTE Spain. Its main job is to turn social-media traffic into leads: a student leaves their name, email, city, university and degree, and IAESTE Spain uses that data for segmented email and to see where demand exists without a local committee. It also explains the programme to companies and universities and sends each audience to the right next step.

Success means a first-time visitor understands what IAESTE is, believes it is real and within reach, and completes one action: leave their details, contact their local committee, or write to the national office.

## Positioning

IAESTE Spain is the Spanish member of IAESTE, a student-run exchange network that places science and engineering students in paid technical internships abroad. The mechanism is reciprocal: a local committee finds a placement in its city for an incoming foreign student, and that placement is exchanged for a place abroad for one of its own students. It is run by volunteers organised in local committees at universities across Spain, coordinated nationally.

## Operating Context

- Students reach the site from Instagram, LinkedIn and other social posts, mostly on mobile.
- Local committees are the student's first point of contact; the national office sits at Universitat Politècnica de València (Edificio 8K, Camino de Vera s/n, 46022 Valencia).
- Content is edited by the marketing team in Payload CMS (`apps/cms`) without code. Leads are stored by `apps/api`.
- The site is published in Spanish (default) and English, with translated URLs.
- Applications themselves happen in IAESTE's international system; this site does not process applications.

## Capabilities and Constraints

- Public claims must say whether a figure refers to IAESTE worldwide or IAESTE Spain, and carry a source and date when the figure can change.
- Do not publish invented testimonials, student stories, statistics, partner logos or events. Placeholder content must look like a placeholder.
- The old iaeste.es gives inconsistent figures (80+ vs 90+ countries, 60 vs 75 years). Do not reuse them without a current source.
- Lead capture, the committee finder map and CMS wiring are separate pieces of work; pages must leave room for them.

## Brand Commitments

- Name: IAESTE Spain (English) / IAESTE España (Spanish). The browser title suffix is "IAESTE Spain" in every language.
- The official IAESTE emblem and wordmark are used unmodified, in IAESTE navy or white.
- The site has one colour scheme. There is no dark mode toggle.
- Official IAESTE colours: navy #0B3D59 (the fill of the logo master), blue #1A84D7 (hover #1776C0), secondary blue #1B75BB, light blue #6AB3ED, and the neutrals #F9F9F9, #E1E1E1, #7A7A7A and #1A1A1A from iaeste.org's production stylesheet. Other tones are derived from these; tokens and sources live in `packages/ui/src/styles/theme.css`.
- Sentence case everywhere: no all-caps headings, labels, navigation or buttons, and no `uppercase` styling. Lettering inside the supplied logo keeps its original form. A test in `apps/web` enforces this.
- Type is Jost, a free face drawn after Futura, which IAESTE uses but needs a paid licence. Futura appears only inside the logo files. Page titles are medium weight, headings semibold, text regular.
- Photography of real IAESTE groups and members is preferred over stock. Stock is never hotlinked.

## Evidence on Hand

- IAESTE worldwide, from <https://iaeste.org/countries> (checked September 2026): 100+ countries served, 374,000+ students sent on internships since 1948, 3,000+ host organisations, 2,500+ volunteers.
- IAESTE was founded in January 1948 at Imperial College London by representatives of 10 European countries; Spain joined in 1951 (old iaeste.es "Sobre IAESTE").
- Internships are paid to cover at least accommodation, food and transport, last from 6 weeks to a year, and are met on arrival by local IAESTE members (old iaeste.es FAQ).
- Named volunteer testimonials with photos exist on the old iaeste.es "Experiencias" page (Irene Delgado, Blanca Marquina and others). These are about volunteering, not internships abroad.
- Local committees with public activity since 2024 (checked September 2026): Zaragoza, Bilbao, Elche, Lleida, Madrid, Málaga and Valencia. iaeste.org counts 8. Evidence and open questions are in `apps/cms/src/seed/data/committees.md`; the national office has not yet confirmed the list.
- Contact: office@iaeste.es for companies and sponsors; Instagram @iaeste_spain, LinkedIn iaeste-spain, Facebook iaeste.es, X @iaeste_spain.
- No usable photo library yet. Imagery on the site is placeholder until IAESTE Spain supplies photos with usage rights.

## Product Principles

1. One obvious next step per audience, with the student lead as the default action.
2. Explain the reciprocal exchange plainly; it is what makes IAESTE different from an internship board.
3. A national family of students: show the network, the committees and real people rather than abstract global language.
4. Modest, sourced claims over hype.
5. Spanish, English and Catalan say the same facts and offer the same actions.

## Accessibility & Inclusion

WCAG 2.2 AA: text contrast, visible focus, keyboard navigation, a skip link, reduced-motion support, and layouts that work from 360px wide.
