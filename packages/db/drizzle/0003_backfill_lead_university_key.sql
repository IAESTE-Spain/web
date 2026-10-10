-- Gives existing leads a university key so the next migration can make the
-- column NOT NULL. drizzle-kit cannot express a backfill computed from another
-- column, so this step is written by hand. It mirrors `nameKey()` from
-- `@iaeste/validators/lead-admin` for the accented letters Spanish and Catalan
-- use: Postgres cannot strip accents without the `unaccent` extension.
UPDATE "leads"
SET "university_key" = trim(both '-' from regexp_replace(
  lower(translate(
    "university",
    'ÀÁÂÄÃÅÈÉÊËÌÍÎÏÒÓÔÖÕÙÚÛÜÑÇÝàáâäãåèéêëìíîïòóôöõùúûüñçý',
    'AAAAAAEEEEIIIIOOOOOUUUUNCYaaaaaaeeeeiiiiooooouuuuncy'
  )),
  '[^a-z0-9]+', '-', 'g'
))
WHERE "university_key" IS NULL;
