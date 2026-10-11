import postgres from "postgres";

import { env as cms } from "@iaeste/env/cms";
import { env as db } from "@iaeste/env/db";

import { API, CMS, credenciales } from "./marcar";

const LOCAL = ["localhost", "127.0.0.1"];
const base = (url: string) => new URL(url).pathname.slice(1);

/**
 * The flows create, publish, delete and send email, so they only run against
 * a local stack whose two databases are named `*_guias`, with email off, and
 * only if the CMS answering on CMS_PUBLIC_URL really uses that database:
 * another checkout's `pnpm dev` can hold the same port.
 */
export async function comprobarEntorno(): Promise<void> {
  const hosts = [
    cms.CMS_PUBLIC_URL,
    cms.API_INTERNAL_URL,
    cms.WEB_INTERNAL_URL,
  ].map((url) => new URL(url).hostname);
  const bases = [base(cms.CMS_DATABASE_URL), base(db.DATABASE_URL)];
  const problema = !hosts.every((host) => LOCAL.includes(host))
    ? `el CMS, la API y la web tienen que estar en localhost (${hosts.join(", ")})`
    : !bases.every((b) => b.endsWith("_guias"))
      ? `las bases de datos tienen que terminar en _guias (${bases.join(", ")})`
      : cms.RESEND_API_KEY
        ? "RESEND_API_KEY tiene que estar vacío para que no salga ningún correo"
        : await cmsDeOtraCopia();
  if (problema) {
    throw new Error(
      `No se hacen capturas: ${problema}. Ver docs/guias/README.md.`,
    );
  }
}

/** Logs in to the running CMS and checks the account matches CMS_DATABASE_URL. */
async function cmsDeOtraCopia(): Promise<string | null> {
  const { email, password } = credenciales("admin");
  const respuesta = await fetch(`${CMS}/api/users/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!respuesta.ok) {
    return `el CMS de ${CMS} no acepta la cuenta del contenido de ejemplo (${respuesta.status})`;
  }
  const { user } = (await respuesta.json()) as {
    user: { id: number; createdAt: string };
  };
  const sql = postgres(cms.CMS_DATABASE_URL, { max: 1 });
  try {
    // A database without the CMS schema has no users table: also another copy.
    const [fila] = await sql<{ id: number; created_at: Date }[]>`
      select id, created_at from users where email = ${email}`.catch(() => []);
    const misma =
      fila?.id === user.id &&
      fila.created_at.getTime() === new Date(user.createdAt).getTime();
    return misma
      ? null
      : `el CMS de ${CMS} no usa la base ${base(cms.CMS_DATABASE_URL)}`;
  } finally {
    await sql.end();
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

const correo = (nombre: string) =>
  `${nombre.split(" ")[0]?.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")}@example.com`;

/** Sent every run: its row has to change in DATABASE_URL, or the API on API_INTERNAL_URL is another copy. */
const SONDA = correo(contactos[0][0]);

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
    const antes = new Date(Date.now() - 1000);
    // The form allows 60 submissions per 15 minutes, so only new contacts are sent.
    for (const [name, university, degree, interest] of contactos) {
      const email = correo(name);
      if (existentes.has(email) && email !== SONDA) continue;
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
      // The probe is the first contact, so another copy's API gets at most this one.
      if (email !== SONDA) continue;
      const [sonda] = await sql<{ updated_at: Date }[]>`
        select updated_at from leads where email = ${SONDA}`;
      if (!sonda || sonda.updated_at < antes) {
        throw new Error(
          `No se hacen capturas: la API de ${API} no usa la base ${base(db.DATABASE_URL)}, o la última ejecución se cortó hace menos de un minuto (espera y repite). Ver docs/guias/README.md.`,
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
