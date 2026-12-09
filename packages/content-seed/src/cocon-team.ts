import type { Locale } from "@iaeste/validators/locale";

import type { ImageKey } from "./images";

interface CoConOrganiser {
  name: string;
  role: Record<Locale, string>;
  phone: string;
  email: string;
  photo?: ImageKey;
}

export const coconOrganisers: CoConOrganiser[] = [
  {
    name: "Lucía Wenhua Torres",
    role: {
      es: "Coordinadora de Eventos de España y Valencia",
      en: "Events Coordinator of Spain and Valencia",
      ca: "Coordinadora d'Esdeveniments d'Espanya i València",
    },
    phone: "+34 635 95 28 10",
    email: "events.iaeste@gmail.com",
    photo: "coconLucia",
  },
  {
    name: "Vicente Galdón",
    role: {
      es: "Presidente del LC de Valencia",
      en: "President of LC Valencia",
      ca: "President del LC de València",
    },
    phone: "+34 601 21 83 81",
    email: "vtegaldongonzalez@gmail.com",
    photo: "coconVicente",
  },
  {
    name: "Ángel Moreno Arcas",
    role: {
      es: "Tesorero del LC de Valencia",
      en: "Treasurer of LC Valencia",
      ca: "Tresorer del LC de València",
    },
    phone: "+34 634 50 66 75",
    email: "iaestevalencia@gmail.com",
    photo: "coconAngel",
  },
  {
    name: "Alba Casorrán",
    role: {
      es: "Representante de España en CoReMa",
      en: "Spanish Representative in CoReMa",
      ca: "Representant espanyola a CoReMa",
    },
    phone: "+34 658 583 932",
    email: "albacasorran.iaeste@gmail.com",
    photo: "coconAlba",
  },
  {
    name: "Vaëa Tesan",
    role: {
      es: "Coordinadora de Eventos de Connect Region y Vicecoordinadora Regional",
      en: "Connect Region Event Coordinator and Regional Vice-Coordinator",
      ca: "Coordinadora d'Esdeveniments de Connect Region i Vicecoordinadora Regional",
    },
    phone: "+33 6 62 80 26 49",
    email: "iaestecore@gmail.com",
    photo: "coconVaea",
  },
];

/** The organisers in one language, without the photos (see `page-slots.ts`). */
export function coconMembers(locale: Locale) {
  return coconOrganisers.map(({ name, role, phone, email }) => ({
    name,
    role: role[locale],
    phone,
    email,
  }));
}
