import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { coconCa, coconEn, coconEs } from "@iaeste/content-seed/cocon";

import { buildScheduleGrid } from "./schedule-grid";

describe("buildScheduleGrid", () => {
  it("builds a valid 4-day grid for the seeded CoCon schedule in every language", () => {
    for (const copy of [coconEs, coconEn, coconCa]) {
      const grid = buildScheduleGrid(copy.programme.days);
      assert.ok(grid);
      assert.equal(grid.days.length, 4);
    }
  });

  it("aligns matching time ranges onto identical grid rows across days", () => {
    const grid = buildScheduleGrid([
      {
        day: "Jueves",
        slots: [
          { time: "15:00 - 19:00", title: "Check-in" },
          { time: "19:00 - 21:00", title: "Tiempo libre" },
          { time: "21:00", title: "Presentaciones" },
        ],
      },
      {
        day: "Viernes",
        slots: [
          { time: "08:00 - 09:00", title: "Desayuno" },
          { time: "09:00 - 12:30", title: "Talleres" },
          { time: "12:30 - 13:30", title: "Comida" },
          { time: "13:30 - 14:00", title: "Foto grupal" },
          { time: "14:00 - 19:30", title: "Talleres" },
          { time: "19:30", title: "Cena" },
        ],
      },
      {
        day: "Sábado",
        slots: [
          { time: "08:00 - 09:00", title: "Desayuno" },
          { time: "09:00 - 12:30", title: "Talleres" },
          { time: "12:30 - 14:00", title: "Comida" },
          { time: "14:00 - 19:30", title: "Talleres" },
          { time: "19:30", title: "Cena" },
        ],
      },
    ]);
    assert.ok(grid);

    const cellFor = (col: number, time: string) =>
      grid.cells.find((c) => c.col === col && c.slot?.time === time);

    const friBreakfast = cellFor(2, "08:00 - 09:00");
    const satBreakfast = cellFor(3, "08:00 - 09:00");
    assert.ok(friBreakfast && satBreakfast);
    assert.equal(friBreakfast.rowStart, satBreakfast.rowStart);
    assert.equal(friBreakfast.rowEnd, satBreakfast.rowEnd);

    const friPhoto = cellFor(2, "13:30 - 14:00");
    const satLunch = cellFor(3, "12:30 - 14:00");
    assert.ok(friPhoto && satLunch);
    assert.equal(friPhoto.rowEnd, satLunch.rowEnd);
  });

  it("returns null when a slot has no parseable time", () => {
    assert.equal(
      buildScheduleGrid([
        { day: "Jueves", slots: [{ time: "Por confirmar", title: "Cena" }] },
      ]),
      null,
    );
  });
});
