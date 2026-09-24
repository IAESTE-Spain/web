import type { ArrayField } from "payload";

import { httpsUrl } from "./validators";

export const socialPlatforms = [
  { label: "Instagram", value: "instagram" },
  { label: "LinkedIn", value: "linkedin" },
  { label: "TikTok", value: "tiktok" },
  { label: "Facebook", value: "facebook" },
  { label: "X (Twitter)", value: "x" },
  { label: "YouTube", value: "youtube" },
] as const;

/** Social profiles, one row per platform. */
export function socialsField(): ArrayField {
  return {
    name: "socials",
    type: "array",
    label: "Redes sociales",
    labels: { singular: "Red social", plural: "Redes sociales" },
    admin: { initCollapsed: true },
    fields: [
      {
        type: "row",
        fields: [
          {
            name: "platform",
            type: "select",
            label: "Red",
            required: true,
            options: [...socialPlatforms],
            admin: { width: "30%" },
          },
          {
            name: "url",
            type: "text",
            label: "Enlace al perfil",
            required: true,
            admin: { width: "70%", placeholder: "https://" },
            validate: httpsUrl,
          },
        ],
      },
    ],
  };
}
