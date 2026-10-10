import type { Locale } from "../types";

/**
 * Copy for the committee pages, in Spanish, English and Catalan: a copy of
 * the CMS seed data (`apps/cms/src/seed/data/committee-pages.ts`), so the
 * site reads identical text from either backend. The quote is the hosting
 * company's testimonial (`committee-experience-seed.ts`). Images are
 * attached by `committee-sites.ts`.
 */
export interface CommitteePageCopy {
  title: string;
  slug: string;
  hero: { eyebrow: string; heading: string; subheading: string; cta: string };
  /** One string per paragraph. */
  talent: { heading: string; body: string[] };
  paperwork: { heading: string; body: string[] };
  quoteRole: string;
  /** Its button links to the national page for companies. */
  closing: { heading: string; body: string; button: string };
}

export interface CommitteePageSeed {
  /** Slug of a committee in `committees.ts`. */
  committeeSlug: string;
  id: string;
  copy: Record<Locale, CommitteePageCopy>;
}

export const committeePages: CommitteePageSeed[] = [
  {
    committeeSlug: "lleida",
    id: "page-lleida-companies",
    copy: {
      es: {
        title: "Acoge en prácticas",
        slug: "acoge-en-practicas",
        hero: {
          eyebrow: "Para empresas",
          heading: "Colabora con IAESTE Lleida",
          subheading:
            "Aporta experiencia internacional a tu equipo. Únete al programa de intercambio de IAESTE y acoge en prácticas remuneradas a estudiantes técnicos de más de 100 países.",
          cta: "Envíanos un correo",
        },
        talent: {
          heading: "Talento internacional, de forma sencilla",
          body: [
            "Al acoger a estudiantes de IAESTE, tu empresa accede a jóvenes motivados, formados en áreas técnicas en universidades de todo el mundo.",
            "Aportan nuevas perspectivas y soluciones creativas gracias al intercambio cultural, y tu empresa amplía su alcance mientras contribuye a la movilidad internacional.",
          ],
        },
        paperwork: {
          heading: "Nosotros nos ocupamos de los trámites",
          body: [
            "IAESTE se encarga de la logística, como el visado y el alojamiento, para que acoger a un estudiante sea sencillo.",
            "En Lleida, el comité recibe al estudiante cuando llega y le ayuda con el visado, el alojamiento y los papeles. Y cada plaza que abre una empresa de Lleida es una plaza en otro país para un estudiante de la UdL.",
          ],
        },
        quoteRole: "CEO de Factory Data",
        closing: {
          heading: "Empieza a colaborar con nosotros",
          body: "Escríbenos a iaeste@udl.cat y descubre cómo acoger a un estudiante internacional puede aportar valor a tu empresa. Los plazos y las condiciones de IAESTE están en la página para empresas.",
          button: "Cómo funciona para empresas",
        },
      },
      en: {
        title: "Host an intern",
        slug: "host-an-intern",
        hero: {
          eyebrow: "For companies",
          heading: "Partner with IAESTE Lleida",
          subheading:
            "Bring international expertise to your team. Join IAESTE's exchange programme and host paid interns, technical students from more than 100 countries.",
          cta: "Send us an email",
        },
        talent: {
          heading: "International talent, made simple",
          body: [
            "By hosting IAESTE interns, your company gains access to motivated students trained in technical fields at universities all over the world.",
            "They bring fresh perspectives and creative solutions through cultural exchange, and your company extends its reach while contributing to international mobility.",
          ],
        },
        paperwork: {
          heading: "We take care of the paperwork",
          body: [
            "IAESTE handles the logistics, such as visas and housing, so hosting a student is straightforward.",
            "In Lleida, the committee meets the student on arrival and helps with their visa, housing and paperwork. And every place a Lleida company opens is a place abroad for a UdL student.",
          ],
        },
        quoteRole: "CEO of Factory Data",
        closing: {
          heading: "Start working with us",
          body: "Write to us at iaeste@udl.cat and find out how hosting an international intern can add value to your company. IAESTE's deadlines and conditions are on the page for companies.",
          button: "How it works for companies",
        },
      },
      ca: {
        title: "Acull en pràctiques",
        slug: "acull-en-practiques",
        hero: {
          eyebrow: "Per a empreses",
          heading: "Col·labora amb IAESTE Lleida",
          subheading:
            "Aporta experiència internacional al teu equip. Uneix-te al programa d'intercanvi d'IAESTE i acull en pràctiques remunerades estudiants tècnics de més de 100 països.",
          cta: "Envia'ns un correu",
        },
        talent: {
          heading: "Talent internacional, de manera senzilla",
          body: [
            "Acollint estudiants d'IAESTE, la teva empresa accedeix a joves motivats, formats en àrees tècniques a universitats d'arreu del món.",
            "Aporten noves perspectives i solucions creatives a través de l'intercanvi cultural, i la teva empresa amplia el seu abast mentre contribueix a la mobilitat internacional.",
          ],
        },
        paperwork: {
          heading: "Nosaltres ens encarreguem dels tràmits",
          body: [
            "IAESTE s'encarrega de la logística, com el visat i l'allotjament, perquè acollir un estudiant sigui senzill.",
            "A Lleida, el comitè rep l'estudiant quan arriba i l'ajuda amb el visat, l'allotjament i els papers. I cada plaça que obre una empresa de Lleida és una plaça en un altre país per a un estudiant de la UdL.",
          ],
        },
        quoteRole: "CEO de Factory Data",
        closing: {
          heading: "Comença a col·laborar amb nosaltres",
          body: "Escriu-nos a iaeste@udl.cat i descobreix com acollir un estudiant internacional pot aportar valor a la teva empresa. Els terminis i les condicions d'IAESTE són a la pàgina per a empreses.",
          button: "Com funciona per a empreses",
        },
      },
    },
  },
];
