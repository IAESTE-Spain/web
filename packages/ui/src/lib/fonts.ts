import { Geist, Geist_Mono } from "next/font/google";

/**
 * Geist for everything: text at regular weights, headings heavy and tightly
 * tracked. Latin Extended covers Spanish and Catalan names.
 */
const sans = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist",
  display: "swap",
});

/** Geist Mono, used sparingly for dates, figures and source notes. */
const mono = Geist_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist-mono",
  display: "swap",
});

/** Class names that declare both font variables. Put them on `<html>`. */
export const fontVariables = `${sans.variable} ${mono.variable}`;
