import type { ImageSpec } from "./images";

/** The CMS's keys for the autonomous communities (`regions` in `apps/cms/src/collections/Committees.ts`). */
type Region =
  | "andalucia"
  | "aragon"
  | "asturias"
  | "baleares"
  | "canarias"
  | "cantabria"
  | "castilla-la-mancha"
  | "castilla-y-leon"
  | "cataluna"
  | "comunidad-valenciana"
  | "extremadura"
  | "galicia"
  | "madrid"
  | "murcia"
  | "navarra"
  | "pais-vasco"
  | "la-rioja"
  | "ceuta"
  | "melilla";

/** A committee in the fields of the CMS's `committees` collection. */
export interface CommitteeSeed {
  name: string;
  slug: string;
  city: string;
  region: Region;
  location: { latitude: number; longitude: number };
  universities?: { name: string; shortName?: string; website?: string }[];
  /** In Spanish; `translations` has the other languages. */
  description?: string;
  translations?: Record<"en" | "ca", { description: string }>;
  email?: string;
  website?: string;
  socials?: {
    platform:
      "instagram" | "linkedin" | "tiktok" | "facebook" | "x" | "youtube";
    url: string;
  }[];
  active: boolean;
  foundedYear?: number;
  logo?: Record<"onDark" | "onLight" | "icon", ImageSpec>;
}

/**
 * IAESTE local committees in Spain, from public sources checked on
 * 2026-09-25. `committees.md` next to this file records the evidence for
 * each entry. Committees without public activity since 2024 are kept with
 * `active: false`: they stay in the admin for the national office to confirm
 * but are hidden from the map and the interest form.
 *
 * Coordinates are the campus the committee works from, geocoded with
 * OpenStreetMap Nominatim and rounded to four decimals.
 */
const lleidaLogo = {
  width: 1600,
  height: 478,
  committeeSlug: "lleida",
  credit: "IAESTE LC Lleida",
  alt: {
    es: "Logo de IAESTE LC Lleida",
    en: "IAESTE LC Lleida logo",
    ca: "Logo d'IAESTE LC Lleida",
  },
};

export const committees: CommitteeSeed[] = [
  {
    name: "IAESTE Aragón",
    slug: "zaragoza",
    city: "Zaragoza",
    region: "aragon",
    location: { latitude: 41.6836, longitude: -0.8885 },
    universities: [
      {
        name: "Universidad de Zaragoza",
        shortName: "UNIZAR",
        website: "https://www.unizar.es",
      },
    ],
    email: "iaeste@unizar.es",
    socials: [
      {
        platform: "instagram",
        url: "https://www.instagram.com/iaeste.aragon/",
      },
    ],
    active: true,
  },
  {
    name: "IAESTE Bilbao",
    slug: "bilbao",
    city: "Bilbao",
    region: "pais-vasco",
    location: { latitude: 43.2622, longitude: -2.9488 },
    universities: [
      {
        name: "Universidad del País Vasco / Euskal Herriko Unibertsitatea",
        shortName: "EHU",
        website: "https://www.ehu.eus",
      },
    ],
    email: "iaestebilbao@gmail.com",
    socials: [
      { platform: "instagram", url: "https://www.instagram.com/iaestebilbao/" },
      { platform: "facebook", url: "https://www.facebook.com/iaeste.bilbao/" },
    ],
    active: true,
  },
  {
    name: "IAESTE LC Elche",
    slug: "elche",
    city: "Elche",
    region: "comunidad-valenciana",
    location: { latitude: 38.277, longitude: -0.6899 },
    universities: [
      {
        name: "Universidad Miguel Hernández de Elche",
        shortName: "UMH",
        website: "https://www.umh.es",
      },
    ],
    website: "https://iaeste.umh.es",
    socials: [
      { platform: "instagram", url: "https://www.instagram.com/iaeste.elche/" },
      { platform: "facebook", url: "https://www.facebook.com/elcheiaeste" },
    ],
    active: true,
  },
  {
    name: "IAESTE LC Lleida",
    slug: "lleida",
    city: "Lleida",
    region: "cataluna",
    location: { latitude: 41.6078, longitude: 0.6228 },
    universities: [
      {
        name: "Universitat de Lleida",
        shortName: "UdL",
        website: "https://www.udl.cat",
      },
    ],
    description:
      "Comité local de IAESTE en la Universitat de Lleida desde 2007. Estudiantes voluntarios que buscan prácticas en empresas de Lleida para estudiantes de otros países y plazas fuera para los de la UdL.",
    translations: {
      en: {
        description:
          "The IAESTE local committee at the Universitat de Lleida since 2007. Student volunteers who find internships at Lleida companies for students from abroad, and places abroad for UdL students.",
      },
      ca: {
        description:
          "Comitè local d'IAESTE a la Universitat de Lleida des del 2007. Estudiants voluntaris que busquen pràctiques en empreses de Lleida per a estudiants d'altres països i places a fora per als de la UdL.",
      },
    },
    email: "iaeste@udl.cat",
    website: "https://iaestelleida.cat",
    socials: [
      {
        platform: "instagram",
        url: "https://www.instagram.com/iaeste.lleida/",
      },
      {
        platform: "linkedin",
        url: "https://www.linkedin.com/company/iaeste-lleida/",
      },
      { platform: "tiktok", url: "https://www.tiktok.com/@iaeste.lleida" },
      { platform: "x", url: "https://x.com/IAESTELCLleida" },
    ],
    logo: {
      onDark: { filename: "lleida-logo-on-dark.png", ...lleidaLogo },
      onLight: { filename: "lleida-logo-on-light.png", ...lleidaLogo },
      icon: {
        filename: "lleida-icon.png",
        width: 512,
        height: 512,
        committeeSlug: "lleida",
        credit: "IAESTE LC Lleida",
        alt: {
          es: "Icono de IAESTE LC Lleida",
          en: "IAESTE LC Lleida icon",
          ca: "Icona d'IAESTE LC Lleida",
        },
      },
    },
    active: true,
    foundedYear: 2007,
  },
  {
    name: "IAESTE LC Madrid",
    slug: "madrid",
    city: "Madrid",
    region: "madrid",
    location: { latitude: 40.4529, longitude: -3.7256 },
    universities: [
      {
        name: "Universidad Politécnica de Madrid",
        shortName: "UPM",
        website: "https://www.upm.es",
      },
    ],
    email: "iaeste.madrid@gmail.com",
    socials: [
      {
        platform: "instagram",
        url: "https://www.instagram.com/iaeste.madrid/",
      },
    ],
    active: true,
  },
  {
    name: "IAESTE LC Málaga",
    slug: "malaga",
    city: "Málaga",
    region: "andalucia",
    location: { latitude: 36.7162, longitude: -4.4736 },
    universities: [
      {
        name: "Universidad de Málaga",
        shortName: "UMA",
        website: "https://www.uma.es",
      },
    ],
    email: "malaga@iaeste.es",
    website: "https://iaestemalaga.es",
    socials: [
      { platform: "instagram", url: "https://www.instagram.com/iaestemalaga/" },
      { platform: "facebook", url: "https://www.facebook.com/iaestelcmalaga/" },
      { platform: "x", url: "https://x.com/iaeste_malaga" },
    ],
    active: true,
  },
  {
    name: "IAESTE Valencia",
    slug: "valencia",
    city: "Valencia",
    region: "comunidad-valenciana",
    location: { latitude: 39.4809, longitude: -0.342 },
    universities: [
      {
        name: "Universitat Politècnica de València",
        shortName: "UPV",
        website: "https://www.upv.es",
      },
    ],
    email: "iaestevalencia@gmail.com",
    website: "https://www.upv.es/entidades/IAESTE/",
    socials: [
      {
        platform: "instagram",
        url: "https://www.instagram.com/iaeste_valencia/",
      },
      { platform: "facebook", url: "https://www.facebook.com/IAESTEVlc/" },
      { platform: "x", url: "https://x.com/iaeste_valencia" },
    ],
    active: true,
  },
  // Listed by older or indirect sources only. Hidden until the national
  // office confirms they are running; see committees.md.
  {
    name: "IAESTE Alicante",
    slug: "alicante",
    city: "Alicante",
    region: "comunidad-valenciana",
    location: { latitude: 38.3851, longitude: -0.5147 },
    universities: [
      {
        name: "Universidad de Alicante",
        shortName: "UA",
        website: "https://www.ua.es",
      },
    ],
    email: "iaeste@eps.ua.es",
    active: false,
  },
  {
    name: "IAESTE Catalunya",
    slug: "barcelona",
    city: "Barcelona",
    region: "cataluna",
    location: { latitude: 41.3881, longitude: 2.1143 },
    universities: [
      {
        name: "Universitat Politècnica de Catalunya",
        shortName: "UPC",
        website: "https://www.upc.edu",
      },
    ],
    email: "info@iaeste.cat",
    active: false,
  },
  {
    name: "IAESTE Granada",
    slug: "granada",
    city: "Granada",
    region: "andalucia",
    location: { latitude: 37.1825, longitude: -3.6077 },
    universities: [
      {
        name: "Universidad de Granada",
        shortName: "UGR",
        website: "https://www.ugr.es",
      },
    ],
    active: false,
  },
  {
    name: "IAESTE Cantabria",
    slug: "santander",
    city: "Santander",
    region: "cantabria",
    location: { latitude: 43.4715, longitude: -3.8019 },
    universities: [
      {
        name: "Universidad de Cantabria",
        shortName: "UC",
        website: "https://web.unican.es",
      },
    ],
    website: "https://iaestecantabria.wixsite.com/iaeste",
    active: false,
  },
  {
    name: "IAESTE LC Sevilla",
    slug: "sevilla",
    city: "Sevilla",
    region: "andalucia",
    location: { latitude: 37.3626, longitude: -5.9871 },
    universities: [
      {
        name: "Universidad de Sevilla",
        shortName: "US",
        website: "https://www.us.es",
      },
    ],
    website: "https://iaestesevilla.wixsite.com/iaeste",
    socials: [
      {
        platform: "instagram",
        url: "https://www.instagram.com/iaeste_sevilla/",
      },
    ],
    active: false,
  },
];
