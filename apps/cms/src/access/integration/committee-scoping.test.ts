import { after, before, describe } from "node:test";

import { env } from "@iaeste/env/test";

import { TestCms } from "./cms";
import { committeePageLinkCases } from "./committee-page-links";
import { committeePageCases } from "./committee-pages";
import { committeeSiteCases } from "./committee-sites";
import { contentMigrationCases } from "./content";
import { editorialCases } from "./editorial";
import { invitationCases } from "./invitations";
import { mediaCases } from "./media";
import { pendingMigrationCases } from "./migrations";
import { settingsCases } from "./settings";

/**
 * Committee scoping through Payload's Local API with access control on, as
 * the admin panel and the REST API apply it, against Postgres. Runs when
 * `CMS_TEST_DATABASE_URL` is set (CI sets it).
 */
const databaseUrl = env.CMS_TEST_DATABASE_URL;

describe(
  "committee scoping (postgres)",
  { skip: databaseUrl ? false : "CMS_TEST_DATABASE_URL is not set" },
  () => {
    const cms = new TestCms();

    before(async () => {
      if (databaseUrl) await cms.start(databaseUrl);
    });
    after(() => cms.stop());

    editorialCases(cms);
    describe("media", () => {
      mediaCases(cms);
    });
    describe("committee sites", () => {
      committeeSiteCases(cms);
    });
    describe("committee pages", () => {
      committeePageCases(cms);
    });
    describe("links to committee pages", () => {
      committeePageLinkCases(cms);
    });
    settingsCases(cms);
    describe("account invitations", () => {
      invitationCases(cms);
    });
    describe("pending migrations", () => {
      pendingMigrationCases(cms);
    });
    describe("content migrations", () => {
      contentMigrationCases(cms);
    });
  },
);
