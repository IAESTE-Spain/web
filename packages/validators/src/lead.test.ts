import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { LeadFormInput } from "./lead";
import { createLeadFormSchema, leadFormSchema } from "./lead";

const validLead = {
  name: "  Ana García ",
  email: " Ana.Garcia@Example.com ",
  university: "Universitat Politècnica de València",
  degree: "Ingeniería Informática",
  studyYear: "3",
  interest: "go_abroad",
  locale: "es",
} satisfies LeadFormInput;

/** Parses input that must fail and returns the first issue. */
function firstIssue(input: unknown, schema = leadFormSchema) {
  const result = schema.safeParse(input);
  assert.ok(!result.success, "expected the input to be rejected");
  return result.error.issues[0];
}

describe("leadFormSchema", () => {
  it("accepts a complete lead and normalises it", () => {
    const lead = leadFormSchema.parse(validLead);

    assert.equal(lead.name, "Ana García");
    assert.equal(lead.email, "ana.garcia@example.com");
    assert.equal(lead.newsletterOptOut, false, "the newsletter is opt-out");
  });

  it("keeps a newsletter opt-out", () => {
    const lead = leadFormSchema.parse({ ...validLead, newsletterOptOut: true });

    assert.equal(lead.newsletterOptOut, true);
  });

  it("rejects an invalid email", () => {
    const issue = firstIssue({ ...validLead, email: "ana@" });

    assert.deepEqual(issue?.path, ["email"]);
  });

  it("requires a university", () => {
    const issue = firstIssue({ ...validLead, university: "  " });

    assert.deepEqual(issue?.path, ["university"]);
  });

  it("rejects an unknown locale or interest", () => {
    assert.deepEqual(firstIssue({ ...validLead, locale: "fr" })?.path, [
      "locale",
    ]);
    assert.deepEqual(firstIssue({ ...validLead, interest: "other" })?.path, [
      "interest",
    ]);
  });
});

describe("createLeadFormSchema", () => {
  it("uses the injected translator for messages", () => {
    const schema = createLeadFormSchema((key) => `es:${key}`);
    const issue = firstIssue({ ...validLead, name: " " }, schema);

    assert.equal(issue?.message, "es:nameRequired");
  });
});
