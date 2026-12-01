/**
 * Cleans up product text copied from suppliers (AliExpress and similar).
 *
 * Supplier descriptions are usually one long block: odd invisible spaces,
 * the same warning repeated four times, "Specifications:" and "How to play:"
 * headings, numbered steps and a packing list all run together. This sorts
 * them into the parts a product page can lay out properly.
 */

/** Spaces that look normal but never wrap (no-break, thin, zero-width, etc.). */
const ODD_SPACES = /[   -​  　﻿]/g;

export const normaliseSpaces = (s: string) => s.replace(ODD_SPACES, " ");

const unique = (items: string[]) => [...new Set(items.map((s) => s.trim()).filter(Boolean))];

/** "Battery not included! Battery not included!" becomes "Battery not included!" */
const collapseRepeats = (s: string) => unique(s.split(/(?<=[.!?])\s+/)).join(" ");

const cutAtWord = (s: string, max: number) => {
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max * 0.6))}…`.replace(/[\s,;:.\-–]+…$/, "…");
};

/** A short, readable product title from a long keyword-stuffed supplier one. */
export function cleanTitle(raw: string, max = 64) {
  let t = normaliseSpaces(raw).replace(/\s+/g, " ").trim();
  // Supplier titles often continue after a separator with more keywords.
  const sep = t.search(/\s[|–—]\s|\s-\s|,\s|\s\/\s|\s\(/);
  if (sep > 12) t = t.slice(0, sep);
  if (t.length > max) {
    const cut = t.slice(0, max + 1);
    t = cut.slice(0, cut.lastIndexOf(" ")).trim();
  }
  return t.replace(/[\s,;:.\-–|/]+$/, "") || raw.trim();
}

const HEADING =
  /^(?:specifications?|specs?|features?|parameters?|product (?:details|information|parameters|description)|description|details|how to (?:play|use)|instructions?|usage|operation|directions?)\s*[:：]?$/i;
const NOTE = /^(?:note|notice|attention|warning|caution|tips?|reminder)s?\s*[:：]\s*(.*)$/i;
const BOX =
  /^(?:packing list|package (?:includes?|list|contents?|including)|packaging|packages?|includes?|included|what'?s in the box|in the box)\s*[:：]\s*(.*)$/i;
const STEP = /^\(?\s*(\d{1,2})\s*[.)、:：]\s*(?!\d)(.+)$/;
const SPEC = /^([^:：]{2,32})[:：]\s*(.+)$/;
/** A line that starts with a quantity, such as "1*Robot" or "2 x Battery", is a packing-list entry. */
const QUANTITY = /^\d+\s*[*x×]\s*\S/i;

/** "1*RobotBattery not included 1*Pen" becomes ["1 × Robot, Battery not included", "1 × Pen"]. */
function splitBox(text: string) {
  const t = text.replace(/([a-z])([A-Z][a-z]+ not included)/g, "$1, $2");
  let parts = t.split(/\s+(?=\d+\s*[*x×]\s*\S)/i);
  if (parts.length === 1) parts = t.split(/\s*[;+]\s*|,\s+(?=[A-Z0-9])/);
  return unique(parts.map((p) => p.replace(/^(\d+)\s*[*x×]\s*/i, "$1 × ")));
}

export interface SupplierText {
  /** One or two short sentences describing the product. */
  summary: string;
  /** "Key: value" facts such as material and size. */
  specs: string[];
  /** Numbered how-to-use steps. */
  steps: string[];
  /** Warnings worth showing prominently, such as "Battery not included". */
  notes: string[];
  /** What's in the box. */
  box: string[];
}

/** Turns plain supplier text (lines separated by \n) into structured parts. */
export function parseSupplierText(raw: string, fallbackName: string): SupplierText {
  const lines = normaliseSpaces(raw)
    .split(/\n+/)
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  const specs: string[] = [];
  const steps: string[] = [];
  const notes: string[] = [];
  const box: string[] = [];
  const free: string[] = [];

  let inBox = false; // true after a "Packing List:" heading whose items are on the following lines
  for (const line of lines) {
    let m: RegExpExecArray | null;
    if (inBox && !HEADING.test(line) && !NOTE.test(line) && !STEP.test(line) && !SPEC.test(line)) {
      box.push(...splitBox(line));
    } else if ((m = NOTE.exec(line))) {
      inBox = false;
      const note = collapseRepeats(m[1]);
      if (note) notes.push(note);
    } else if (HEADING.test(line)) {
      inBox = false;
    } else if ((m = BOX.exec(line))) {
      if (m[1]) box.push(...splitBox(m[1]));
      else inBox = true;
    } else if (QUANTITY.test(line)) {
      box.push(...splitBox(line));
    } else if ((m = STEP.exec(line))) {
      inBox = false;
      steps.push(m[2].trim());
    } else if ((m = SPEC.exec(line)) && !/^https?$/i.test(m[1].trim())) {
      inBox = false;
      specs.push(`${m[1].trim()}: ${m[2].trim()}`);
    } else {
      free.push(line);
    }
  }

  // Free text becomes the summary; whatever does not fit becomes extra detail lines.
  const sentences = unique(free.join(" ").split(/(?<=[.!?])\s+/));
  let summary = "";
  const rest: string[] = [];
  for (const s of sentences) {
    if (summary.length < 160 && (summary + " " + s).trim().length <= 280) summary = `${summary} ${s}`.trim();
    else rest.push(s);
  }
  if (!summary) {
    const name = specs.find((s) => /^name:/i.test(s));
    summary = name ? name.replace(/^name:\s*/i, "") : fallbackName;
  }
  const extra = rest.map((s) => cutAtWord(s, 220));

  return {
    summary: cutAtWord(summary, 300),
    specs: unique([...specs.filter((s) => !/^name:/i.test(s)), ...extra]).slice(0, 16),
    steps: unique(steps).slice(0, 12),
    notes: unique(notes).slice(0, 3),
    // A bare "Battery not included" is a warning, not box contents; the notes already show it.
    box: unique(box.filter((b) => !(/not included/i.test(b) && !/^\d+\s*[×*x]/i.test(b)))).slice(0, 12),
  };
}
