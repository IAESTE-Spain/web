import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, it } from "node:test";

import { coconCa, coconEn, coconEs } from "@iaeste/content-seed/cocon";

import type { TransitToken } from "./transit";
import { EMT_COLOURS, transitTokens } from "./transit";

const joined = (tokens: TransitToken[]) => tokens.map((t) => t.text).join("");
const lines = (text: string) =>
  transitTokens(text).flatMap((t) =>
    t.kind === "icon" || t.kind === "badge" ? [`${t.system}:${t.text}`] : [],
  );
const modes = (text: string) =>
  transitTokens(text).flatMap((t) => (t.kind === "mode" ? [t.mode] : []));

describe("transitTokens", () => {
  it("splits a places route into modes and line badges", () => {
    assert.deepEqual(transitTokens("Metro L6 · Bus 99"), [
      { kind: "mode", mode: "metro", text: "Metro" },
      { kind: "text", text: " " },
      {
        kind: "icon",
        system: "metro",
        text: "L6",
        src: "/images/transit/metrovalencia-l6.svg",
      },
      { kind: "text", text: " · " },
      { kind: "mode", mode: "bus", text: "Bus" },
      { kind: "text", text: " " },
      {
        kind: "icon",
        system: "emt",
        text: "99",
        src: "/images/transit/emt-99.png",
      },
    ]);
    assert.deepEqual(lines("Metro L3 · L5"), ["metro:L3", "metro:L5"]);
  });

  it("reads Cercanías codes only when the text names Cercanías", () => {
    assert.deepEqual(
      lines("take Cercanías line C1 to Madrid-Chamartín (12 min)."),
      ["cercanias:C1"],
    );
    assert.deepEqual(lines("coge la línea C1 de Cercanías"), ["cercanias:C1"]);
    assert.deepEqual(
      lines("Take the C6 bus to Alicante-Terminal station."),
      [],
    );
  });

  it("marks only the first word for each mode", () => {
    assert.deepEqual(
      modes("agafa la línia C1 de Rodalies (Cercanías). Allà, l'AVE"),
      ["train"],
    );
    assert.deepEqual(
      modes("Desde la T4 (autobús gratuito desde T1), coge la línea C1"),
      ["bus"],
    );
    assert.deepEqual(modes("a Renfe train to Valencia"), ["train"]);
  });

  it("keeps an elided Catalan article with the word it belongs to", () => {
    assert.deepEqual(transitTokens("Agafa l'autobús C6"), [
      { kind: "text", text: "Agafa " },
      { kind: "mode", mode: "bus", text: "l'autobús" },
      { kind: "text", text: " C6" },
    ]);
    assert.equal(
      transitTokens("Allà, l’AVE").find((t) => t.kind === "mode")?.text,
      "l’AVE",
    );
  });

  it("leaves unknown codes and look-alike words as text", () => {
    for (const text of [
      "L12 and C9 and T4",
      "Metrovalencia, metros, Lavender, busy, AVENUE",
      "",
    ]) {
      assert.deepEqual(
        transitTokens(text).filter((t) => t.kind !== "text"),
        [],
        text,
      );
    }
  });

  it("reads the SUMA card in the local transport copy of every language", () => {
    const sumaCard = (copy: typeof coconEs) =>
      transitTokens(copy.arrival.items[0]?.description ?? "").filter(
        (t) => t.kind !== "text",
      );
    const suma = {
      kind: "icon",
      system: "suma",
      text: "SUMA",
      src: "/images/transit/suma.png",
    };
    assert.deepEqual(sumaCard(coconEs), [
      suma,
      { kind: "mode", mode: "metro", text: "metro" },
      { kind: "mode", mode: "bus", text: "autobús" },
    ]);
    assert.deepEqual(sumaCard(coconEn), [
      suma,
      { kind: "mode", mode: "metro", text: "metro" },
      { kind: "mode", mode: "bus", text: "bus" },
    ]);
    assert.deepEqual(sumaCard(coconCa), [
      suma,
      { kind: "mode", mode: "metro", text: "metro" },
      { kind: "mode", mode: "bus", text: "autobús" },
    ]);
  });

  it("gives back the seeded copy unchanged in every language", () => {
    for (const copy of [coconEs, coconEn, coconCa]) {
      const texts = [
        ...copy.information.places.flatMap((p) =>
          (p.routes ?? []).map((r) => r.lines),
        ),
        ...copy.arrival.journeys.flatMap((j) => j.steps.split("\n")),
        ...copy.arrival.items.map((item) => item.description),
      ];
      for (const text of texts) assert.equal(joined(transitTokens(text)), text);
    }
  });
});

function luminance(hex: string) {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [hi = 0, lo = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe("line icons and badges", () => {
  it("point at an icon file for every line they show as an icon", () => {
    const icons = [
      ..."1 2 3 4 5 6 7 8 9 10".split(" ").map((n) => `L${n}`),
      ...["Bus 71", "Bus 99", "bus 4", "Cercanías C1", "SUMA 10"],
    ].flatMap((text) => transitTokens(text).filter((t) => t.kind === "icon"));
    assert.equal(icons.length, 15);
    for (const { src } of icons) {
      assert.ok(
        existsSync(new URL(`../../../public${src}`, import.meta.url)),
        src,
      );
    }
  });

  it("draw a badge for an EMT number with no icon", () => {
    assert.deepEqual(lines("Bus 5"), ["emt:5"]);
    assert.equal(transitTokens("Bus 5").at(-1)?.kind, "badge");
  });

  it("use EMT's own white on red for drawn badges, which reaches about 4:1", () => {
    assert.equal(
      contrast(EMT_COLOURS.fill, EMT_COLOURS.ink).toFixed(2),
      "4.03",
    );
  });
});
