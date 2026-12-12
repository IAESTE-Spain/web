import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { LeadErrorTranslator } from "./api-errors";
import { leadStateFromApi } from "./api-errors";
import { clientIpFromHeaders } from "./client-ip";
import {
  groupUniversities,
  leadAudience,
  leadFormValues,
  leadInputFromFormData,
  universityPrefill,
} from "./form";
import {
  parseUtmCookie,
  serializeUtm,
  utmFromFormData,
  utmFromSearchParams,
} from "./utm";
import { validateLead } from "./validate";

const t: LeadErrorTranslator = (key, values) =>
  values ? `${key}:${JSON.stringify(values)}` : key;

function form(entries: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(entries)) data.append(key, value);
  return data;
}

const filled = {
  name: " Ana García ",
  email: "Ana@Example.com",
  university: "Universitat Politècnica de València",
  universityOther: "ignored",
  degree: "Ingeniería Química",
  phone: "",
  interest: "join_committee",
  privacy: "on",
  website: "",
};

describe("leadInputFromFormData and validateLead", () => {
  it("builds a lead the shared schema accepts, with UTMs and locale", () => {
    const input = leadInputFromFormData(
      form({ ...filled, utm_source: "instagram" }),
      { locale: "en" },
    );
    const result = validateLead(input, t);
    assert.ok(result.ok);
    assert.equal(result.data.email, "ana@example.com");
    assert.equal(result.data.name, "Ana García");
    assert.equal(result.data.locale, "en");
    assert.equal(result.data.utmSource, "instagram");
    assert.ok("university" in result.data);
    assert.equal(result.data.university, "Universitat Politècnica de València");
    assert.equal(result.data.phone, undefined);
    assert.equal(result.data.newsletter, false);
    assert.equal(result.data.website, undefined);
  });

  it("reads the phone in the country picked next to it", () => {
    const lead = (phoneCountry: string) =>
      validateLead(
        leadInputFromFormData(
          form({ ...filled, phone: "612 345 678", phoneCountry }),
          { locale: "es" },
        ),
        t,
      );

    const spain = lead("ES");
    assert.ok(spain.ok && "phone" in spain.data);
    assert.equal(spain.data.phone, "+34 612 34 56 78");
    assert.deepEqual(lead("GB"), {
      ok: false,
      fieldErrors: { phone: "phoneInvalid" },
    });
  });

  it("reports each invalid field once, with the localised message", () => {
    const input = leadInputFromFormData(
      form({
        ...filled,
        name: "",
        email: "nope",
      }),
      { locale: "es" },
    );
    const result = validateLead(input, t);
    assert.ok(!result.ok);
    assert.deepEqual(result.fieldErrors, {
      name: "nameRequired",
      email: "emailInvalid",
    });
  });

  it("sends the typed university for another one", () => {
    const typed = (universityOther: string) =>
      validateLead(
        leadInputFromFormData(
          form({ ...filled, university: "other", universityOther }),
          { locale: "es" },
        ),
        t,
      );
    const given = typed(" Universidad de Soria ");
    const empty = typed(" ");
    assert.ok(given.ok && "university" in given.data);
    assert.equal(given.data.university, "Universidad de Soria");
    assert.ok(!empty.ok);
    assert.deepEqual(empty.fieldErrors, { university: "universityRequired" });
  });

  it("reads the newsletter box", () => {
    const input = leadInputFromFormData(form({ ...filled, newsletter: "on" }), {
      locale: "es",
    });
    const result = validateLead(input, t);
    assert.ok(result.ok);
    assert.equal(result.data.newsletter, true);
  });

  it("keeps what the person typed for the next render", () => {
    assert.equal(leadFormValues(form(filled)).degree, "Ingeniería Química");
  });
});

describe("leadAudience", () => {
  it("tells students with a committee from those without one", () => {
    assert.equal(leadAudience("join_committee", "UPV"), "member");
    assert.equal(leadAudience("join_committee", "other"), "new-committee");
  });
  it("keeps anyone else's interest", () => {
    assert.equal(leadAudience("company", ""), "company");
  });
});

describe("groupUniversities", () => {
  it("groups by city in order, listing each university once", () => {
    assert.deepEqual(
      groupUniversities(
        [
          {
            city: "Valencia",
            universities: ["UPV", "Universitat de València"],
          },
          { city: "Alicante", universities: ["Universidad de Alicante"] },
          { city: "Valencia", universities: ["UPV", "CEU"] },
          { city: "Soria", universities: [] },
        ],
        "es",
      ),
      [
        { city: "Alicante", universities: ["Universidad de Alicante"] },
        {
          city: "Valencia",
          universities: ["CEU", "Universitat de València", "UPV"],
        },
      ],
    );
  });
});

describe("universityPrefill", () => {
  const listed = ["Universitat de Lleida", "Universidad de Zaragoza"];
  it("selects a listed university regardless of accents and case", () => {
    assert.deepEqual(universityPrefill("universitat de lleida", listed), {
      university: "Universitat de Lleida",
      universityOther: "",
    });
  });
  it("falls back to another university", () => {
    assert.deepEqual(universityPrefill(" Universidad de Soria ", listed), {
      university: "other",
      universityOther: "Universidad de Soria",
    });
  });
  it("ignores an empty name", () => {
    assert.equal(universityPrefill("  ", listed), null);
  });
});

describe("leadStateFromApi", () => {
  const context = {
    email: "ana@example.com",
    newsletter: true,
    values: { name: "Ana" },
    t,
  };

  it("treats 202 as success", () => {
    assert.deepEqual(
      leadStateFromApi(
        { kind: "response", status: 202, body: { status: "accepted" } },
        context,
      ),
      { status: "success", email: "ana@example.com", newsletter: true },
    );
  });

  it("maps 400 issues to localised field errors", () => {
    const state = leadStateFromApi(
      {
        kind: "response",
        status: 400,
        body: {
          error: "invalid_request",
          issues: [
            { path: ["email"], message: "Enter a valid email address." },
            { path: ["email"], message: "again" },
            {
              path: ["phone"],
              message:
                "Enter a phone number that exists in the chosen country.",
            },
            { path: ["unknown"], message: "?" },
          ],
        },
      },
      context,
    );
    assert.deepEqual(state, {
      status: "error",
      fieldErrors: { email: "emailInvalid", phone: "phoneInvalid" },
      formError: undefined,
      values: { name: "Ana" },
    });
  });

  it("falls back to a form error when a 400 names no known field", () => {
    const state = leadStateFromApi(
      { kind: "response", status: 400, body: {} },
      context,
    );
    assert.equal(state.status === "error" && state.formError, "invalid");
  });

  it("explains the rate limit in minutes", () => {
    const state = leadStateFromApi(
      {
        kind: "response",
        status: 429,
        body: { error: "rate_limited", retryAfterSeconds: 130 },
      },
      context,
    );
    assert.equal(
      state.status === "error" && state.formError,
      'rateLimited:{"minutes":3}',
    );
  });

  it("puts an undeliverable opt-in on the email field", () => {
    const state = leadStateFromApi(
      { kind: "response", status: 502, body: { error: "email_failed" } },
      context,
    );
    assert.deepEqual(state.status === "error" && state.fieldErrors, {
      email: "emailFailed",
    });
  });

  it("reports an unreachable or failing API", () => {
    for (const outcome of [
      { kind: "unreachable" } as const,
      { kind: "response", status: 500, body: null } as const,
    ]) {
      const state = leadStateFromApi(outcome, context);
      assert.equal(state.status === "error" && state.formError, "unavailable");
    }
  });
});

describe("utm", () => {
  it("reads utm parameters and ignores the rest", () => {
    assert.deepEqual(
      utmFromSearchParams(
        new URLSearchParams("utm_source=ig&utm_campaign=%20otono%20&x=1"),
      ),
      { utmSource: "ig", utmCampaign: "otono" },
    );
    assert.equal(utmFromSearchParams(new URLSearchParams("x=1")), null);
  });

  it("round-trips through the cookie and survives junk", () => {
    const utm = { utmSource: "ig", utmMedium: "social" };
    assert.deepEqual(parseUtmCookie(serializeUtm(utm)), utm);
    assert.deepEqual(parseUtmCookie("{not json"), {});
    assert.deepEqual(parseUtmCookie('{"utmSource":42}'), {});
    assert.deepEqual(parseUtmCookie(undefined), {});
  });

  it("prefers the stored first-touch UTMs over the form's own", () => {
    const formData = form({ ...filled, utm_source: "page" });
    const stored = leadInputFromFormData(formData, {
      locale: "es",
      utm: { utmSource: "cookie" },
    });
    assert.equal(stored.utmSource, "cookie");
    assert.equal(
      leadInputFromFormData(formData, { locale: "es" }).utmSource,
      "page",
    );
  });

  it("reads the hidden form fields and ignores junk", () => {
    assert.deepEqual(
      utmFromFormData(form({ utm_source: " ig ", utm_medium: "", x: "1" })),
      { utmSource: "ig" },
    );
    assert.deepEqual(utmFromFormData(form({})), {});
  });
});

describe("clientIpFromHeaders", () => {
  it("trusts only the entry the proxy appended", () => {
    assert.equal(
      clientIpFromHeaders(
        new Headers({ "x-forwarded-for": "1.1.1.1, 203.0.113.9" }),
      ),
      "203.0.113.9",
    );
    assert.equal(
      clientIpFromHeaders(new Headers({ "x-real-ip": "198.51.100.1" })),
      "198.51.100.1",
    );
    assert.equal(clientIpFromHeaders(new Headers()), undefined);
  });
});
