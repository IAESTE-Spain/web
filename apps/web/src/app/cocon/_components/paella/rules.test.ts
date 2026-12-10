import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { Ingredient } from "./rules";
import {
  HEAT,
  heatAt,
  isTooLate,
  judge,
  kindOf,
  moodOf,
  MOODS,
  neededFirst,
  PANTRY,
} from "./rules";

const essentials = PANTRY.filter((item) => kindOf(item) === "essential");
const recipe: Ingredient[] = [
  "oil",
  "chicken",
  "rabbit",
  "bajoqueta",
  "tomato",
  "paprika",
  "water",
  "saffron",
  "garrofo",
  "salt",
  "snails",
  "rice",
  "rosemary",
];
const perfect = HEAT.indexOf("socarrat");

describe("the order of the recipe", () => {
  it("lets the traditional recipe through from start to end", () => {
    recipe.forEach((item, index) => {
      const pan = recipe.slice(0, index);
      assert.deepEqual(neededFirst(pan, item), [], item);
      assert.equal(isTooLate(pan, item), false, item);
    });
    assert.deepEqual(neededFirst(recipe), []);
  });

  it("asks only for the next step", () => {
    assert.deepEqual(neededFirst([], "rice"), ["oil"]);
    assert.deepEqual(neededFirst(["oil"], "water"), ["chicken", "rabbit"]);
    assert.deepEqual(neededFirst(["oil", "chicken"]), ["rabbit"]);
  });

  it("needs all ten essentials, and none of the extras", () => {
    assert.equal(essentials.length, 10);
    assert.deepEqual(neededFirst(essentials), []);
    for (const item of essentials) {
      assert.deepEqual(
        neededFirst(essentials.filter((other) => other !== item)),
        [item],
      );
    }
  });

  it("refuses extras once their step has passed", () => {
    assert.ok(isTooLate(["oil", "water"], "paprika"));
    assert.ok(isTooLate(recipe, "onion"));
    assert.equal(isTooLate(recipe, "rosemary"), false);
  });

  it("takes an essential back at any time, so nobody gets stuck", () => {
    for (const item of essentials) {
      assert.equal(isTooLate(essentials, item), false);
    }
  });

  it("lets a crime in whenever", () => {
    assert.deepEqual(neededFirst([], "chorizo"), []);
    assert.equal(isTooLate(recipe, "chorizo"), false);
  });
});

describe("moodOf", () => {
  const level = (pan: Ingredient[], slips = 0, stirred = false) =>
    MOODS.indexOf(moodOf({ pan, slips, stirred }));

  it("starts calm and grows happier with a good pan", () => {
    assert.equal(moodOf({ pan: [], slips: 0, stirred: false }), "calm");
    const levels = recipe.map((_, index) => level(recipe.slice(0, index + 1)));
    assert.deepEqual(
      levels,
      [...levels].sort((a, b) => a - b),
    );
    assert.equal(MOODS[level(recipe)], "delighted");
  });

  it("is not won back by one good ingredient after a crime", () => {
    const pan: Ingredient[] = ["oil", "chicken", "chorizo"];
    assert.equal(MOODS[level(pan)], "outraged");
    assert.equal(MOODS[level([...pan, "rabbit"])], "outraged");
  });

  it("stays annoyed at best while a crime is in the pan", () => {
    assert.equal(MOODS[level([...recipe, "chorizo"])], "annoyed");
    assert.equal(MOODS[level(recipe, 0, true)], "annoyed");
  });

  it("dips for debatable ingredients and slips", () => {
    assert.ok(
      level(["oil", "chicken", "rabbit", "onion"]) <
        level(["oil", "chicken", "rabbit", "bajoqueta"]),
    );
    assert.ok(level(["oil"], 3) < level(["oil"]));
  });

  it("stays on the scale", () => {
    assert.equal(level(["chorizo", "peas", "seafood"], 50, true), 0);
  });
});

describe("heatAt", () => {
  it("goes from soup to socarrat to charcoal", () => {
    assert.equal(heatAt(0), "soup");
    assert.equal(heatAt(perfect - 1), "soup");
    assert.equal(heatAt(perfect), "socarrat");
    assert.equal(heatAt(HEAT.indexOf("charcoal")), "charcoal");
    assert.equal(heatAt(HEAT.length), "charcoal");
  });

  it("leaves at least three seconds for socarrat", () => {
    assert.ok(HEAT.filter((heat) => heat === "socarrat").length >= 3);
  });
});

describe("judge", () => {
  it("judges a clean pan by its time on the heat", () => {
    const at = (second: number) =>
      judge({ pan: essentials, stirred: false, second }).result;
    assert.equal(at(0), "soup");
    assert.equal(at(perfect), "socarrat");
    assert.equal(at(HEAT.length - 1), "charcoal");
  });

  it("allows the extras and only mentions the debatable ones", () => {
    assert.deepEqual(
      judge({ pan: [...recipe, "onion"], stirred: false, second: perfect }),
      { result: "socarrat", crimes: [], debatable: ["onion"] },
    );
  });

  it("puts a crime before the heat and names every one", () => {
    for (const second of [0, perfect, HEAT.length - 1]) {
      assert.deepEqual(
        judge({
          pan: [...essentials, "chorizo", "seafood"],
          stirred: true,
          second,
        }),
        {
          result: "crime",
          crimes: ["chorizo", "seafood", "stir"],
          debatable: [],
        },
      );
    }
  });
});
