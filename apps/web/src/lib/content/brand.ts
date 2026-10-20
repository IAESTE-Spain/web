import type { BrandGuideCopy } from "@iaeste/content-seed/brand";

/** The brand guide's words; its layout, colour values and logos are in code. */
export type BrandGuide = BrandGuideCopy;

export type BrandFileSection = "photos" | "social" | "documents";

/** A file to download from the brand guide. */
export interface BrandFile {
  id: string;
  url: string;
  filename: string;
  title: string;
  /** What it is for, in a sentence or two. */
  description: string;
  section: BrandFileSection;
  bytes: number;
  /** Pixel size, for images. */
  width?: number;
  height?: number;
  /** A small image of the file for its card. */
  preview?: string;
  /** The file's own text is in English. */
  english: boolean;
}
