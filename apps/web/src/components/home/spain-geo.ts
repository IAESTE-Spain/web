/**
 * A deliberately simplified outline of Spain for the network graphic, plus
 * university cities shown as context. Coordinates are [latitude, longitude].
 * This is a diagram, not a map: accuracy is a few kilometres at best.
 */
export type LatLng = readonly [number, number];

export const MAINLAND: LatLng[] = [
  [43.77, -7.87],
  [43.54, -7.04],
  [43.56, -5.66],
  [43.47, -3.79],
  [43.4, -3.0],
  [43.37, -1.79],
  [43.05, -1.35],
  [42.82, -0.3],
  [42.7, 0.7],
  [42.5, 1.45],
  [42.43, 2.2],
  [42.43, 3.15],
  [42.32, 3.32],
  [42.26, 3.18],
  [41.67, 2.79],
  [41.35, 2.17],
  [41.1, 1.25],
  [40.72, 0.87],
  [39.97, 0.02],
  [39.45, -0.32],
  [38.73, 0.23],
  [38.34, -0.48],
  [37.97, -0.68],
  [37.63, -0.69],
  [37.58, -0.98],
  [36.72, -2.19],
  [36.83, -2.46],
  [36.72, -3.52],
  [36.7, -4.42],
  [36.5, -4.88],
  [36.14, -5.35],
  [36.01, -5.61],
  [36.53, -6.3],
  [37.2, -7.4],
  [37.9, -7.3],
  [38.2, -6.95],
  [38.8, -7.1],
  [39.4, -7.3],
  [39.7, -7.5],
  [40.2, -6.9],
  [41.0, -6.8],
  [41.6, -6.3],
  [41.95, -6.6],
  [41.9, -7.9],
  [41.87, -8.87],
  [42.2, -8.85],
  [42.9, -9.27],
  [43.37, -8.4],
];

export const ISLANDS: LatLng[][] = [
  // Mallorca
  [
    [39.95, 3.1],
    [39.87, 3.2],
    [39.6, 3.45],
    [39.35, 3.1],
    [39.45, 2.75],
    [39.55, 2.35],
    [39.75, 2.6],
    [39.95, 2.9],
  ],
  // Menorca
  [
    [40.05, 3.8],
    [40.0, 4.3],
    [39.85, 4.25],
    [39.95, 3.85],
  ],
  // Ibiza
  [
    [39.1, 1.6],
    [38.95, 1.5],
    [38.85, 1.4],
    [38.9, 1.25],
    [39.05, 1.3],
  ],
];

/** University cities, drawn faintly behind the committees. */
export const UNIVERSITY_CITIES: { name: string; at: LatLng }[] = [
  { name: "Madrid", at: [40.42, -3.7] },
  { name: "Barcelona", at: [41.39, 2.17] },
  { name: "Sevilla", at: [37.39, -5.98] },
  { name: "Granada", at: [37.18, -3.6] },
  { name: "Málaga", at: [36.72, -4.42] },
  { name: "Bilbao", at: [43.26, -2.93] },
  { name: "Donostia", at: [43.32, -1.98] },
  { name: "Santander", at: [43.46, -3.81] },
  { name: "Oviedo", at: [43.36, -5.86] },
  { name: "Santiago de Compostela", at: [42.88, -8.54] },
  { name: "A Coruña", at: [43.36, -8.41] },
  { name: "Vigo", at: [42.24, -8.72] },
  { name: "Valladolid", at: [41.65, -4.72] },
  { name: "Salamanca", at: [40.97, -5.66] },
  { name: "León", at: [42.6, -5.57] },
  { name: "Burgos", at: [42.34, -3.7] },
  { name: "Pamplona", at: [42.81, -1.65] },
  { name: "Logroño", at: [42.46, -2.44] },
  { name: "Girona", at: [41.98, 2.82] },
  { name: "Tarragona", at: [41.12, 1.24] },
  { name: "Castelló", at: [39.99, -0.05] },
  { name: "Alacant", at: [38.35, -0.48] },
  { name: "Murcia", at: [37.99, -1.13] },
  { name: "Cartagena", at: [37.63, -1.0] },
  { name: "Almería", at: [36.83, -2.46] },
  { name: "Jaén", at: [37.78, -3.78] },
  { name: "Córdoba", at: [37.89, -4.78] },
  { name: "Cádiz", at: [36.53, -6.29] },
  { name: "Huelva", at: [37.26, -6.94] },
  { name: "Badajoz", at: [38.88, -6.97] },
  { name: "Cáceres", at: [39.48, -6.37] },
  { name: "Ciudad Real", at: [38.98, -3.93] },
  { name: "Toledo", at: [39.86, -4.03] },
  { name: "Albacete", at: [38.99, -1.86] },
  { name: "Cuenca", at: [40.07, -2.14] },
  { name: "Palma", at: [39.57, 2.65] },
  { name: "Zaragoza", at: [41.65, -0.89] },
  { name: "Lleida", at: [41.61, 0.62] },
  { name: "València", at: [39.47, -0.38] },
  { name: "Las Palmas de Gran Canaria", at: [28.12, -15.44] },
  { name: "San Cristóbal de La Laguna", at: [28.49, -16.32] },
];

/** Bounds of the main frame (mainland and Balearics). */
export const FRAME = { north: 44, south: 35.8, west: -9.6, east: 4.6 };

/** Bounds of the Canary Islands inset. */
export const CANARIES = { north: 29.5, south: 27.5, west: -18.3, east: -13.3 };
