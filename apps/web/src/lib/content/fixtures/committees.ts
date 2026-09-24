import type { Committee } from "../types";

/**
 * Development fixtures. Only committees confirmed by public sources are
 * listed; the full national list comes from the CMS.
 */
export const committees: Committee[] = [
  {
    id: "lc-valencia",
    slug: "valencia",
    name: "IAESTE Valencia",
    city: "Valencia",
    region: "Comunitat Valenciana",
    universities: ["Universitat Politècnica de València"],
    lat: 39.4817,
    lng: -0.3417,
    active: true,
  },
  {
    id: "lc-zaragoza",
    slug: "zaragoza",
    name: "IAESTE Zaragoza",
    city: "Zaragoza",
    region: "Aragón",
    universities: ["Universidad de Zaragoza"],
    lat: 41.6835,
    lng: -0.8886,
    active: true,
  },
  {
    id: "lc-lleida",
    slug: "lleida",
    name: "IAESTE LC Lleida",
    city: "Lleida",
    region: "Catalunya",
    universities: ["Universitat de Lleida"],
    lat: 41.6076,
    lng: 0.6231,
    website: "https://iaestelleida.cat",
    active: true,
  },
];
