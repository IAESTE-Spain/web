import type { GroupField } from "payload";

/**
 * Search and social sharing overrides. Every field is optional: the site
 * falls back to the page's own title, summary and image, then to the
 * defaults in Ajustes del sitio.
 */
export function seoField(): GroupField {
  return {
    name: "seo",
    type: "group",
    label: "SEO y redes sociales",
    admin: {
      description:
        "Opcional. Cómo aparece esta página en Google y al compartirla. Si lo dejas vacío se usan el título, el resumen y la imagen de la página.",
    },
    fields: [
      {
        name: "title",
        type: "text",
        label: "Título para buscadores",
        localized: true,
        maxLength: 70,
        admin: { description: "Hasta 60 caracteres se muestran completos." },
      },
      {
        name: "description",
        type: "textarea",
        label: "Descripción para buscadores",
        localized: true,
        maxLength: 200,
        admin: { description: "Entre 120 y 160 caracteres es lo ideal." },
      },
      {
        name: "image",
        type: "upload",
        relationTo: "media",
        label: "Imagen al compartir",
        admin: {
          description:
            "Sustituye la imagen generada automáticamente al compartir en WhatsApp, LinkedIn, etc.",
        },
      },
    ],
  };
}
