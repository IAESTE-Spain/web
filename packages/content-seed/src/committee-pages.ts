/**
 * Committee pages the seed creates, in Spanish, English and Catalan.
 * Lleida's page for companies follows the committee's own page for
 * companies (iaestelleida.cat/es/company, checked 2026-10-10), keeping only
 * what holds for Lleida; the programme's figures are the national ones.
 * Images are named on the Spanish copy only; every language shares them.
 */

import type { Link, PageCopy } from "./committee-copy";
import { committeeExperiences } from "./committee-experiences";

export interface CommitteePageCopy extends PageCopy {
  title: string;
  slug: string;
}

export interface CommitteePageSeed {
  /** Slug of a committee in `committees.ts`. */
  committeeSlug: string;
  es: CommitteePageCopy;
  en: CommitteePageCopy;
  ca: CommitteePageCopy;
}

const lleidaEmail = (label: string): Link => ({
  label,
  type: "external",
  url: "mailto:iaeste@udl.cat",
});

const companiesPage = (label: string): Link => ({
  label,
  type: "internal",
  page: "companies",
});

/** The hosting company whose words the committee published. */
const factoryData = committeeExperiences.find(
  (experience) => experience.hostCompany === "Factory Data",
);
if (!factoryData) throw new Error("Factory Data's testimonial is missing");

export const committeePages: CommitteePageSeed[] = [
  {
    committeeSlug: "lleida",
    es: {
      title: "Acoge en prácticas",
      slug: "acoge-en-practicas",
      hero: {
        eyebrow: "Para empresas",
        heading: "Colabora con IAESTE Lleida",
        subheading:
          "Aporta experiencia internacional a tu equipo. Únete al programa de intercambio de IAESTE y acoge en prácticas remuneradas a estudiantes técnicos de más de 100 países.",
        primaryCta: lleidaEmail("Envíanos un correo"),
        image: "lleidaAssembly",
      },
      sections: [
        {
          blockType: "imageText",
          heading: "Talento internacional, de forma sencilla",
          body: [
            "Al acoger a estudiantes de IAESTE, tu empresa accede a jóvenes motivados, formados en áreas técnicas en universidades de todo el mundo.",
            "Aportan nuevas perspectivas y soluciones creativas gracias al intercambio cultural, y tu empresa amplía su alcance mientras contribuye a la movilidad internacional.",
          ],
          image: "lleidaHero",
        },
        {
          blockType: "imageText",
          heading: "Nosotros nos ocupamos de los trámites",
          body: [
            "IAESTE se encarga de la logística, como el visado y el alojamiento, para que acoger a un estudiante sea sencillo.",
            "En Lleida, el comité recibe al estudiante cuando llega y le ayuda con el visado, el alojamiento y los papeles. Y cada plaza que abre una empresa de Lleida es una plaza en otro país para un estudiante de la UdL.",
          ],
          image: "lleidaAssemblyDinner",
          imageSide: "left",
          tone: "navy",
        },
        {
          blockType: "quote",
          quote: factoryData.quote.es,
          name: factoryData.studentName,
          role: "CEO de Factory Data",
          photo: "lleidaJoanCabos",
        },
        {
          blockType: "ctaBand",
          heading: "Empieza a colaborar con nosotros",
          body: "Escríbenos a iaeste@udl.cat y descubre cómo acoger a un estudiante internacional puede aportar valor a tu empresa. Los plazos y las condiciones de IAESTE están en la página para empresas.",
          button: companiesPage("Cómo funciona para empresas"),
          image: "lleidaAuctionZaragoza",
        },
      ],
    },
    en: {
      title: "Host an intern",
      slug: "host-an-intern",
      hero: {
        eyebrow: "For companies",
        heading: "Partner with IAESTE Lleida",
        subheading:
          "Bring international expertise to your team. Join IAESTE's exchange programme and host paid interns, technical students from more than 100 countries.",
        primaryCta: lleidaEmail("Send us an email"),
      },
      sections: [
        {
          blockType: "imageText",
          heading: "International talent, made simple",
          body: [
            "By hosting IAESTE interns, your company gains access to motivated students trained in technical fields at universities all over the world.",
            "They bring fresh perspectives and creative solutions through cultural exchange, and your company extends its reach while contributing to international mobility.",
          ],
        },
        {
          blockType: "imageText",
          heading: "We take care of the paperwork",
          body: [
            "IAESTE handles the logistics, such as visas and housing, so hosting a student is straightforward.",
            "In Lleida, the committee meets the student on arrival and helps with their visa, housing and paperwork. And every place a Lleida company opens is a place abroad for a UdL student.",
          ],
        },
        {
          blockType: "quote",
          quote: factoryData.quote.en,
          name: factoryData.studentName,
          role: "CEO of Factory Data",
        },
        {
          blockType: "ctaBand",
          heading: "Start working with us",
          body: "Write to us at iaeste@udl.cat and find out how hosting an international intern can add value to your company. IAESTE's deadlines and conditions are on the page for companies.",
          button: companiesPage("How it works for companies"),
        },
      ],
    },
    ca: {
      title: "Acull en pràctiques",
      slug: "acull-en-practiques",
      hero: {
        eyebrow: "Per a empreses",
        heading: "Col·labora amb IAESTE Lleida",
        subheading:
          "Aporta experiència internacional al teu equip. Uneix-te al programa d'intercanvi d'IAESTE i acull en pràctiques remunerades estudiants tècnics de més de 100 països.",
        primaryCta: lleidaEmail("Envia'ns un correu"),
      },
      sections: [
        {
          blockType: "imageText",
          heading: "Talent internacional, de manera senzilla",
          body: [
            "Acollint estudiants d'IAESTE, la teva empresa accedeix a joves motivats, formats en àrees tècniques a universitats d'arreu del món.",
            "Aporten noves perspectives i solucions creatives a través de l'intercanvi cultural, i la teva empresa amplia el seu abast mentre contribueix a la mobilitat internacional.",
          ],
        },
        {
          blockType: "imageText",
          heading: "Nosaltres ens encarreguem dels tràmits",
          body: [
            "IAESTE s'encarrega de la logística, com el visat i l'allotjament, perquè acollir un estudiant sigui senzill.",
            "A Lleida, el comitè rep l'estudiant quan arriba i l'ajuda amb el visat, l'allotjament i els papers. I cada plaça que obre una empresa de Lleida és una plaça en un altre país per a un estudiant de la UdL.",
          ],
        },
        {
          blockType: "quote",
          quote: factoryData.quote.ca,
          name: factoryData.studentName,
          role: "CEO de Factory Data",
        },
        {
          blockType: "ctaBand",
          heading: "Comença a col·laborar amb nosaltres",
          body: "Escriu-nos a iaeste@udl.cat i descobreix com acollir un estudiant internacional pot aportar valor a la teva empresa. Els terminis i les condicions d'IAESTE són a la pàgina per a empreses.",
          button: companiesPage("Com funciona per a empreses"),
        },
      ],
    },
  },
];
