import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * The next migrations replace the committee sites' fixed slots
 * (`home.about`, `about.whoWeAre`, `join.volunteer`, …) with sections and
 * drop their columns, which would lose any text written in them. Stop
 * instead, so that text can be moved out first.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  const { rows } = await db.execute(
    sql`SELECT count(*)::int AS count FROM "committee_sites"`,
  )
  const count = Number(rows[0]?.count ?? 0)
  if (count > 0) {
    throw new Error(
      `committee_sites has ${count} row(s), trashed ones included. The next migrations replace the committee sites' fixed slots with sections and would drop their text. Copy that text out, delete the sites for good, then migrate again.`,
    )
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
