import type { Payload, PayloadRequest } from "payload";

import type { Config } from "../payload-types";

/** Pages with a hero. Legal texts have none and are written from scratch. */
type PageSlug = Exclude<keyof Config["globals"], "site-settings" | "legal">;

/**
 * Starting headings for each page, in Spanish. Deliberately short: they
 * give the site something to render and are meant to be rewritten. No
 * figures, since every figure needs a source and a date.
 */
const heroes: Record<PageSlug, { heading: string; subheading?: string }> = {
  home: {
    heading: "Prácticas remuneradas en el extranjero",
    subheading:
      "IAESTE conecta a estudiantes de ciencias, ingeniería, tecnología y artes aplicadas con empresas de todo el mundo.",
  },
  about: {
    heading: "Quiénes somos",
    subheading:
      "Una asociación internacional de estudiantes, sin ánimo de lucro, que organiza prácticas técnicas en el extranjero.",
  },
  students: {
    heading: "Haz tus prácticas en otro país",
    subheading:
      "Prácticas remuneradas en empresas e instituciones de otros países, con el apoyo de un comité local.",
  },
  companies: {
    heading: "Incorpora talento internacional",
    subheading:
      "Acoge a estudiantes de otros países en prácticas técnicas, con la gestión de IAESTE.",
  },
  universities: {
    heading: "Abre el mundo a tu alumnado",
    subheading:
      "Hazte centro miembro y ofrece a tus estudiantes prácticas técnicas en el extranjero.",
  },
  join: {
    heading: "Participa en IAESTE",
    subheading:
      "Únete a un comité local como voluntario o funda uno en tu universidad.",
  },
  contact: {
    heading: "Contacto",
    subheading: "Escríbenos y te respondemos lo antes posible.",
  },
};

/** Other slots a page needs before it can be published. */
const extras: Partial<Record<PageSlug, Record<string, unknown>>> = {
  home: {
    audiences: {
      students: { title: "Estudiantes" },
      companies: { title: "Empresas" },
      universities: { title: "Universidades" },
    },
  },
};

export async function seedGlobals(payload: Payload, req: PayloadRequest) {
  for (const [slug, hero] of Object.entries(heroes) as [
    PageSlug,
    (typeof heroes)[PageSlug],
  ][]) {
    // An empty global has no hero yet, whatever the generated types say.
    const current: { hero?: { heading?: string | null } } =
      await payload.findGlobal({ slug, req, draft: true });
    if (current.hero?.heading) {
      payload.logger.info(`Seed: página «${slug}» ya tiene contenido`);
      continue;
    }

    await payload.updateGlobal({
      slug,
      req,
      data: { _status: "published", hero, ...extras[slug] },
    });
    payload.logger.info(`Seed: página «${slug}» creada`);
  }

  const settings: { emails?: { general?: string | null } } =
    await payload.findGlobal({ slug: "site-settings", req });
  if (settings.emails?.general) {
    payload.logger.info("Seed: los ajustes del sitio ya existen");
    return;
  }

  // Public contact details and profiles as published on the previous site.
  await payload.updateGlobal({
    slug: "site-settings",
    req,
    data: {
      emails: { general: "office@iaeste.es", companies: "office@iaeste.es" },
      socials: [
        {
          platform: "instagram",
          url: "https://www.instagram.com/iaeste_spain/",
        },
        {
          platform: "linkedin",
          url: "https://www.linkedin.com/company/iaeste-spain/",
        },
        { platform: "facebook", url: "https://www.facebook.com/iaeste.es/" },
        { platform: "x", url: "https://x.com/iaeste_spain" },
      ],
      applicationUrl: "https://iaeste.smartsimple.ie/",
      footer: { legalName: "IAESTE España" },
    },
  });
  payload.logger.info("Seed: ajustes del sitio creados");
}
