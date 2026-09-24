import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { LeadFormInput } from "./lead";
import { createLeadFormSchema, leadFormSchema, OTHER_CITY } from "./lead";

const validLead = {
  name: "  Ana García ",
  email: " Ana.Garcia@Example.com ",
  city: "valencia",
  university: "Universitat Politècnica de València",
  degree: "Ingeniería Informática",
  studyYear: "3",
  interest: "go_abroad",
  locale: "es",
  consent: true,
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
  });

  it("requires consent to be explicitly given", () => {
    const issue = firstIssue({ ...validLead, consent: false });

    assert.deepEqual(issue?.path, ["consent"]);
  });

  it("rejects an invalid email", () => {
    const issue = firstIssue({ ...validLead, email: "ana@" });

    assert.deepEqual(issue?.path, ["email"]);
  });

  it("requires the city name when the city has no committee", () => {
    const issue = firstIssue({ ...validLead, city: OTHER_CITY });
    const given = leadFormSchema.safeParse({
      ...validLead,
      city: OTHER_CITY,
      cityOther: "Soria",
    });

    assert.deepEqual(issue?.path, ["cityOther"]);
    assert.equal(given.success, true);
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
