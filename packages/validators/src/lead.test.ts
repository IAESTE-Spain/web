import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { LeadFormInput } from "./lead";
import { createLeadFormSchema, leadFormSchema } from "./lead";

const validLead = {
  name: "  Ana García ",
  email: " Ana.Garcia@Example.com ",
  university: "Universitat Politècnica de València",
  interest: "join_committee",
  locale: "es",
  privacy: true,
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
    assert.equal(lead.newsletter, false, "the newsletter is opt-in");
  });

  it("requires accepting the privacy policy", () => {
    for (const privacy of [undefined, false]) {
      assert.deepEqual(firstIssue({ ...validLead, privacy })?.path, [
        "privacy",
      ]);
    }
  });

  it("takes phone numbers however people write them, and nothing else", () => {
    for (const phone of ["600000000", "+34 600 00 00 00", "(973) 70-33-64"]) {
      assert.ok(leadFormSchema.safeParse({ ...validLead, phone }).success);
    }
    for (const phone of ["12", "no tengo", "+ . ( ) - -"]) {
      const issue = firstIssue({ ...validLead, phone });
      assert.deepEqual(issue?.path, ["phone"]);
    }
  });

  it("asks an organisation for its name and a message", () => {
    const { university: _none, ...person } = validLead;
    const company = { ...person, interest: "company", message: "Hola" };

    assert.deepEqual(firstIssue(company)?.path, ["organisation"]);
    assert.ok(
      leadFormSchema.safeParse({ ...company, organisation: "Acme" }).success,
    );
    assert.ok(
      leadFormSchema.safeParse({ ...company, interest: "contact" }).success,
      "anyone else may leave the organisation out",
    );
    assert.deepEqual(
      firstIssue({ ...company, organisation: "Acme", message: " " })?.path,
      ["message"],
    );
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
