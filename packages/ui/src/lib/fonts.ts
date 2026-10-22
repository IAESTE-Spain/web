import { Jost } from "next/font/google";

/**
 * Jost for everything: a free face drawn after Futura, IAESTE's typeface.
 * Statement headlines light, headings semibold, text regular. Latin Extended
 * covers Spanish and Catalan names.
 */
const sans = Jost({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--font-jost",
  display: "swap",
});

/** Class names that declare the font variable. Put them on `<html>`. */
export const fontVariables = sans.variable;
