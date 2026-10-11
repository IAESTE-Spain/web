import postgres from "postgres";

import { env as cms } from "@iaeste/env/cms";
import { env as db } from "@iaeste/env/db";

import { API } from "./marcar";

/**
 * The flows create, publish and delete content, so they only ever run
 * against a local stack whose two databases are named `*_guias`.
 */
export function comprobarEntorno(): void {
  const host = new URL(cms.CMS_PUBLIC_URL).hostname;
  const base = (url: string) => new URL(url).pathname.slice(1);
  const bases = [base(cms.CMS_DATABASE_URL), base(db.DATABASE_URL)];
  if (
    !["localhost", "127.0.0.1"].includes(host) ||
    !bases.every((b) => b.endsWith("_guias"))
  ) {
    throw new Error(
      `Las capturas solo se hacen contra una copia local con bases de datos *_guias (CMS en ${host}, bases ${bases.join(", ")}). Ver docs/guias/README.md.`,
    );
  }
}

const contactos = [
  [
    "Lucía Fernández",
    "Universitat de Lleida",
    "Grado en Ingeniería Informática",
    "go_abroad",
  ],
  [
    "Marc Puig",
    "Universitat de Lleida",
    "Grado en Ingeniería Agroalimentaria",
    "join_committee",
  ],
  [
    "Carmen López",
    "Universidad Politécnica de Madrid",
    "Grado en Ingeniería Aeroespacial",
    "go_abroad",
  ],
  [
    "Javier Moreno",
    "Universidad de Málaga",
    "Grado en Ingeniería Industrial",
    "go_abroad",
  ],
  [
    "Andrés Castro",
    "Universidad de Granada",
    "Grado en Arquitectura",
    "go_abroad",
  ],
  ["Sara Gómez", "Universidad de Oviedo", "Grado en Química", "go_abroad"],
  [
    "Nuria Vidal",
    "Universidad de Salamanca",
    "Grado en Biotecnología",
    "go_abroad",
  ],
  ["Pablo Ruiz", "Universidad de Salamanca", "Grado en Física", "go_abroad"],
  [
    "Elena Navarro",
    "Universidad de Extremadura",
    "Grado en Ingeniería Civil",
    "join_committee",
  ],
] as const;

/** Sent from guide 14; deleted first so each run starts without it. */
export const ASUNTO_ENVIO = "Abrimos la convocatoria de prácticas 2027";

/**
 * Fills the contact list through the public form endpoint, then confirms
 * every contact except one. Confirming takes SQL because the confirmation
 * link only exists in the API's log.
 */
export async function prepararContactos(): Promise<void> {
  const sql = postgres(db.DATABASE_URL, { max: 1 });
  try {
    const existentes = new Set(
      (await sql<{ email: string }[]>`select email from leads`).map(
        (fila) => fila.email,
      ),
    );
    // The form allows 60 submissions per 15 minutes, so only new contacts are sent.
    for (const [name, university, degree, interest] of contactos) {
      const email = `${name.split(" ")[0]?.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")}@example.com`;
      if (existentes.has(email)) continue;
      const respuesta = await fetch(`${API}/v1/leads`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          university,
          degree,
          studyYear: "3",
          interest,
          locale: "es",
        }),
      });
      if (respuesta.status !== 202) {
        throw new Error(
          `El formulario rechazó a ${name}: ${respuesta.status} ${await respuesta.text()}`,
        );
      }
    }
    await sql`update leads set status = 'confirmed', confirmed_at = now()
      where email like '%@example.com' and email <> 'pablo@example.com' and status = 'pending'`;
    await sql`delete from broadcasts where subject = ${ASUNTO_ENVIO}`;
  } finally {
    await sql.end();
  }
}
