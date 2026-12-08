import type { ScheduleDay, ScheduleSlot } from "@/lib/content";

export interface GridCell {
  col: number;
  rowStart: number;
  rowEnd: number;
  slot?: ScheduleSlot;
}

export interface ScheduleGrid {
  days: string[];
  rowCount: number;
  cells: GridCell[];
}

interface ParsedSlot {
  slot: ScheduleSlot;
  start: number;
  explicitEnd?: number;
}

const RANGE_RE = /^\s*(\d{1,2})[:.](\d{2})\s*[-–—]\s*(\d{1,2})[:.](\d{2})/;
const START_RE = /^\s*(\d{1,2})[:.](\d{2})/;

function toMinutes(hours: string, minutes: string): number {
  return Number(hours) * 60 + Number(minutes);
}

function parseSlot(slot: ScheduleSlot): ParsedSlot | null {
  const range = RANGE_RE.exec(slot.time);
  if (range?.[1] && range[2] && range[3] && range[4]) {
    const start = toMinutes(range[1], range[2]);
    const end = toMinutes(range[3], range[4]);
    if (end > start) return { slot, start, explicitEnd: end };
  }
  const single = START_RE.exec(slot.time);
  if (single?.[1] && single[2]) {
    return { slot, start: toMinutes(single[1], single[2]) };
  }
  return null;
}

/**
 * Aligns multi-day schedule slots onto shared chronological row bands so the
 * same hours line up horizontally across every day. Returns `null` if any
 * slot has no recognisable time, letting the caller fall back to stacked lists.
 */
export function buildScheduleGrid(days: ScheduleDay[]): ScheduleGrid | null {
  if (days.length === 0) return null;

  const parsedDays: ParsedSlot[][] = [];
  for (const day of days) {
    const parsed: ParsedSlot[] = [];
    for (const slot of day.slots) {
      const item = parseSlot(slot);
      if (!item) return null;
      parsed.push(item);
    }
    parsedDays.push(parsed);
  }

  // Resolve start/end intervals per day, nudging simultaneous start times
  // (e.g. 12:30 arrival + 12:30 post-conference) into sequential bands.
  let dayEnd = 0;
  const resolvedDays = parsedDays.map((slots) => {
    let cursor = 0;
    return slots.map((item, index) => {
      const start = Math.max(item.start, cursor);
      const next = slots[index + 1];
      let end = item.explicitEnd;
      if (end === undefined || end <= start) {
        if (next) {
          end = next.start > start ? next.start : start + 60;
        } else {
          end = start + 120;
        }
      }
      cursor = end;
      if (end > dayEnd) dayEnd = end;
      return {
        slot: item.slot,
        start,
        end,
        openEnded: !item.explicitEnd && !next,
      };
    });
  });

  // Stretch open-ended final slots (e.g. 19:00 evening, 21:00 presentations)
  // to the shared end of the day.
  const normalizedDays = resolvedDays.map((slots) =>
    slots.map((item) => ({
      slot: item.slot,
      start: item.start,
      end: item.openEnded ? Math.max(item.end, dayEnd) : item.end,
    })),
  );

  const timeSet = new Set<number>();
  for (const slots of normalizedDays) {
    for (const item of slots) {
      timeSet.add(item.start);
      timeSet.add(item.end);
    }
  }
  const times = [...timeSet].sort((a, b) => a - b);
  const minTime = times[0];
  const maxTime = times.at(-1);
  if (minTime === undefined || maxTime === undefined || times.length < 2) {
    return null;
  }
  const rowOf = (minutes: number) => times.indexOf(minutes) + 2;

  const cells: GridCell[] = [];
  normalizedDays.forEach((slots, dayIndex) => {
    const col = dayIndex + 1;
    let cursor = minTime;
    for (const item of slots) {
      if (item.start > cursor) {
        cells.push({
          col,
          rowStart: rowOf(cursor),
          rowEnd: rowOf(item.start),
        });
      }
      cells.push({
        col,
        rowStart: rowOf(item.start),
        rowEnd: rowOf(item.end),
        slot: item.slot,
      });
      cursor = item.end;
    }
    if (cursor < maxTime) {
      cells.push({
        col,
        rowStart: rowOf(cursor),
        rowEnd: rowOf(maxTime),
      });
    }
  });

  return {
    days: days.map((d) => d.day),
    rowCount: times.length - 1,
    cells,
  };
}
