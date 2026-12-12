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

  it("checks the phone against the country it is dialled from", () => {
    const phone = (number: string, phoneCountry?: string) => {
      const lead = leadFormSchema.parse({
        ...validLead,
        phone: number,
        phoneCountry,
      });
      return "phone" in lead ? lead.phone : undefined;
    };

    assert.equal(phone("612345678", "ES"), "+34 612 34 56 78");
    assert.equal(phone("(973) 70-33-64", "ES"), "+34 973 70 33 64");
    assert.equal(phone("07400 123456", "GB"), "+44 7400 123456");
    assert.equal(phone("+33 6 12 34 56 78", "ES"), "+33 6 12 34 56 78");
    assert.equal(phone("0033 612345678", "ES"), "+33 6 12 34 56 78");
    assert.equal(phone("612345678"), "+34 612 34 56 78", "Spain by default");
    assert.equal(phone("612345678", "XX"), "+34 612 34 56 78");

    for (const [number, country] of [
      ["612345678", "GB"],
      ["12", "ES"],
      ["123456789", "ES"],
      ["no tengo 612345678", "ES"],
      ["+ . ( ) - -", "ES"],
    ]) {
      const issue = firstIssue({
        ...validLead,
        phone: number,
        phoneCountry: country,
      });
      assert.deepEqual(issue?.path, ["phone"], `${number} in ${country}`);
    }
  });

  it("drops the country, and has nothing to check without a phone", () => {
    const lead = leadFormSchema.parse({ ...validLead, phoneCountry: "ES" });
    assert.ok(!("phoneCountry" in lead));
    assert.equal((lead as { phone?: string }).phone, undefined);
  });

  it("reports a wrong phone along with the other mistakes", () => {
    const result = leadFormSchema.safeParse({
      ...validLead,
      email: "nope",
      phone: "123",
      phoneCountry: "ES",
    });
    assert.ok(!result.success);
    assert.deepEqual(result.error.issues.map((issue) => issue.path[0]).sort(), [
      "email",
      "phone",
    ]);
  });

  it("accepts its own output, as the API gets it from the web", () => {
    const sent = leadFormSchema.parse({
      ...validLead,
      phone: "7400 123456",
      phoneCountry: "GB",
    });
    assert.deepEqual(leadFormSchema.parse(sent), sent);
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
