"use client";

import type { CSSProperties } from "react";
import { useEffect, useEffectEvent, useId, useRef, useState } from "react";
import { XIcon } from "lucide-react";
import { useFormatter, useLocale, useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";

import type { Crime, Heat, Ingredient, Mood, Verdict } from "./rules";
import { track } from "@/lib/analytics";
import styles from "./game.module.css";
import { Glyph, Iaia } from "./glyphs";
import { Pan } from "./pan";
import {
  crimesIn,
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

type Phase = "pantry" | "heat" | "done";

const ZONES: readonly Heat[] = ["soup", "socarrat", "charcoal"];

/** Seconds the iaia spends on the spoon before looking at the rice again. */
const STIR_SCOLDING = 2;
const MOOD_AFTER: Record<Verdict["result"], Mood> = {
  soup: "annoyed",
  socarrat: "delighted",
  charcoal: "annoyed",
  crime: "outraged",
};

interface Remark {
  text: string;
  /** Said of a crime, so it stands out. */
  angry: boolean;
}

function isDinnerTime() {
  const hour = new Date().getHours();
  return hour >= 20 || hour < 5;
}

export function PaellaGame({ onClose }: { onClose: () => void }) {
  const t = useTranslations("CoConPaella");
  const format = useFormatter();
  const locale = useLocale();
  const titleId = useId();

  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const action = useRef<HTMLButtonElement>(null);

  const hello = (): Remark => ({
    text: t(isDinnerTime() ? "says.dinner" : "says.hello"),
    angry: false,
  });
  const [phase, setPhase] = useState<Phase>("pantry");
  const [pan, setPan] = useState<readonly Ingredient[]>([]);
  const [slips, setSlips] = useState(0);
  const [second, setSecond] = useState(0);
  const [stirredAt, setStirredAt] = useState<number | null>(null);
  const [remark, setRemark] = useState(hello);

  const heat = heatAt(second);
  const stirred = stirredAt !== null;
  const verdict = judge({ pan, stirred, second });

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  // Each phase replaces the buttons of the one before, focus included.
  useEffect(() => {
    (phase === "pantry" ? title : action).current?.focus();
  }, [phase]);

  function finish() {
    setPhase("done");
    track("paella-finish", { result: verdict.result });
  }

  const tick = useEffectEvent(() => {
    if (second + 1 < HEAT.length) setSecond(second + 1);
    else finish();
  });
  useEffect(() => {
    if (phase !== "heat") return;
    const timer = setInterval(tick, 1000);
    return () => {
      clearInterval(timer);
    };
  }, [phase]);

  const list = (items: readonly Crime[]) =>
    format.list(
      items.map((item) =>
        item === "stir"
          ? t("verdicts.crime.stir")
          : t(`names.${item}`).toLocaleLowerCase(locale),
      ),
    );

  function say(text: string, angry = false) {
    setRemark({ text, angry });
  }

  function refuse(text: string) {
    setSlips(slips + 1);
    say(text);
  }

  function toggle(ingredient: Ingredient) {
    const kind = kindOf(ingredient);
    if (pan.includes(ingredient)) {
      setPan(pan.filter((item) => item !== ingredient));
      if (kind === "crime") setSlips(slips + 1);
      say(t("says.removed"));
      return;
    }
    const first = neededFirst(pan, ingredient);
    if (first.length > 0) {
      refuse(t("says.first", { list: list(first) }));
      return;
    }
    if (isTooLate(pan, ingredient)) {
      refuse(t("says.late"));
      return;
    }
    setPan([...pan, ingredient]);
    const crimes = crimesIn(pan);
    const good = kind === "essential" || kind === "welcome";
    say(
      good && crimes.length > 0
        ? t("says.grudging", { list: list(crimes) })
        : t(`lines.${ingredient}`),
      kind === "crime",
    );
  }

  function start() {
    const first = neededFirst(pan);
    if (first.length > 0) say(t("says.first", { list: list(first) }));
    else setPhase("heat");
  }

  function restart() {
    setPhase("pantry");
    setPan([]);
    setSlips(0);
    setSecond(0);
    setStirredAt(null);
    setRemark(hello());
  }

  function heatRemark(): Remark {
    return stirredAt !== null && second - stirredAt < STIR_SCOLDING
      ? { text: t("says.stir"), angry: true }
      : { text: t(`says.${heat}`), angry: false };
  }

  const said = phase === "heat" ? heatRemark() : remark;
  const mood =
    phase === "done"
      ? MOOD_AFTER[verdict.result]
      : moodOf({ pan, slips, stirred });
  const angry = phase === "done" ? verdict.result === "crime" : said.angry;

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      // A click on the backdrop lands on the dialog itself.
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className={styles.dialog}
    >
      <div className={styles.game} data-phase={phase}>
        <div className={styles.stage} data-angry={angry || undefined}>
          <h2 ref={title} id={titleId} tabIndex={-1} className={styles.title}>
            {t("title")}
          </h2>
          <Pan
            pan={pan}
            heat={phase === "done" ? heat : undefined}
            onFire={phase === "heat" || (phase === "pantry" && pan.length > 0)}
          />
          <div className={styles.speech}>
            <MoodFace mood={mood} />
            <div role="status" className={styles.remark}>
              {phase === "done" ? (
                <VerdictText verdict={verdict} list={list} />
              ) : (
                <p key={said.text} className={styles.line}>
                  {said.text}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className={styles.side}>
          {phase === "pantry" ? (
            <>
              <div className={styles.pantry}>
                <h3 className={styles.heading}>{t("pantry")}</h3>
                <p className={styles.hint}>{t("hint")}</p>
                <ul className={styles.ingredients}>
                  {PANTRY.map((ingredient) => (
                    <li key={ingredient}>
                      <button
                        type="button"
                        aria-pressed={pan.includes(ingredient)}
                        onClick={() => {
                          toggle(ingredient);
                        }}
                        className={styles.ingredient}
                      >
                        <svg aria-hidden viewBox="-12 -12 24 24">
                          <Glyph ingredient={ingredient} />
                        </svg>
                        {t(`names.${ingredient}`)}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.actions}>
                <Button type="button" onClick={start}>
                  {t("start")}
                </Button>
              </div>
            </>
          ) : (
            <>
              <HeatBar second={second} />
              <div className={styles.actions}>
                {phase === "heat" ? (
                  <>
                    <Button ref={action} type="button" onClick={finish}>
                      {t("off")}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setStirredAt(second);
                      }}
                    >
                      {t("stir")}
                    </Button>
                  </>
                ) : (
                  <Button ref={action} type="button" onClick={restart}>
                    {t("again")}
                  </Button>
                )}
              </div>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label={t("close")}
          onClick={() => dialog.current?.close()}
          className={styles.close}
        >
          <XIcon aria-hidden />
        </button>
      </div>
    </dialog>
  );
}

/** The iaia's face, and her mood as dots for whoever cannot read it there. */
function MoodFace({ mood }: { mood: Mood }) {
  const t = useTranslations("CoConPaella");
  const level = MOODS.indexOf(mood) + 1;
  return (
    <div
      role="meter"
      aria-label={t("mood")}
      aria-valuemin={1}
      aria-valuemax={MOODS.length}
      aria-valuenow={level}
    >
      <Iaia mood={mood} className={styles.iaia} />
      <div className={styles.dots}>
        {MOODS.map((name, index) => (
          <span key={name} data-on={index < level || undefined} />
        ))}
      </div>
    </div>
  );
}

function VerdictText({
  verdict: { result, crimes, debatable },
  list,
}: {
  verdict: Verdict;
  list: (items: readonly Crime[]) => string;
}) {
  const t = useTranslations("CoConPaella");
  if (result === "crime") {
    const meaning = t("headlineMeaning");
    return (
      <>
        <p lang="ca-valencia" className={styles.verdict}>
          {t("headline")}
        </p>
        {meaning ? <p className={styles.meaning}>{meaning}</p> : null}
        <p>{t("verdicts.crime.text", { list: list(crimes) })}</p>
      </>
    );
  }
  return (
    <>
      <p className={styles.verdict}>{t(`verdicts.${result}.title`)}</p>
      <p>
        {result === "socarrat" && debatable.length > 0
          ? t("verdicts.socarrat.debatable", { list: list(debatable) })
          : t(`verdicts.${result}.text`)}
      </p>
    </>
  );
}

/** One cell per second. The zones are named and patterned, not only coloured. */
function HeatBar({ second }: { second: number }) {
  const t = useTranslations("CoConPaella");
  const labelId = useId();
  return (
    <div className={styles.heat}>
      <h3 id={labelId} className={styles.heading}>
        {t("heatLabel")}
      </h3>
      <div
        role="progressbar"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={HEAT.length - 1}
        aria-valuenow={second}
        aria-valuetext={t(`zones.${heatAt(second)}`)}
        className={styles.cells}
      >
        {HEAT.map((zone, index) => (
          <span
            key={index}
            data-zone={zone}
            data-lit={index <= second || undefined}
            data-now={index === second || undefined}
          />
        ))}
      </div>
      <div aria-hidden className={styles.zones}>
        {ZONES.map((zone) => (
          <span
            key={zone}
            data-now={heatAt(second) === zone || undefined}
            style={
              {
                "--cells": HEAT.filter((cell) => cell === zone).length,
              } as CSSProperties
            }
          >
            {t(`zones.${zone}`)}
          </span>
        ))}
      </div>
    </div>
  );
}
