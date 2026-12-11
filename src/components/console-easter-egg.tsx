"use client";

import { useEffect, useRef } from "react";

/**
 * Console easter egg, faithful to the old Angular portfolio: one
 * single console.log (after a clear) where the word "Hello" repeats
 * as a texture filling giant block letters that spell HELLO, followed
 * by badge-style segments for the open-source invite. Ours adds brand
 * colour styling per segment instead of the old plain two-segment log.
 */
const FONT: Record<string, string[]> = {
  H: ["#...#", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  E: ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
  L: ["#....", "#....", "#....", "#....", "#....", "#....", "#####"],
  O: [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
};

/**
 * Renders HELLO as block letters (each pixel 2 chars wide, 2 rows
 * tall, 2-char letter gaps), filling lit pixels with a continuous
 * stream of the word "Hello" read left to right, top to bottom, so
 * fragments like "lloHe" appear exactly like the old art.
 */
function helloArt(): string {
  const texture = "Hello";
  let step = 0;
  const lines: string[] = [];

  for (const rowIndex of [0, 1, 2, 3, 4, 5, 6]) {
    const expanded = "HELLO"
      .split("")
      .map((ch) => FONT[ch][rowIndex].split("").map((px) => px.repeat(2)).join(""))
      .join("  ");
    for (let y = 0; y < 2; y++) {
      let line = "";
      for (const cell of expanded) {
        if (cell === "#") {
          line += texture[step % texture.length];
          step++;
        } else {
          line += " ";
        }
      }
      lines.push(line.trimEnd());
    }
  }

  return "\n" + lines.join("\n") + "\n";
}

export function ConsoleEasterEgg() {
  const doneRef = useRef(false);

  useEffect(() => {
    if (doneRef.current) return;
    doneRef.current = true;

    console.clear();
    console.log(
      `%c${helloArt()}\n%c Well hello, viewer \n%cInterested in the code behind this website? You are in luck: this site is open source. Come say hi, tell me what you are debugging, or browse the codebase:\nhttps://github.com/iamsainikhil/portfolio\n%cP.S. The custom cursor, the winding ribbon, the completion confetti: all hand-built. No templates were harmed.`,
      // Sage is light enough to read on dark DevTools themes too, and
      // the fixed 8.5px size plus 56-char width keeps the art intact
      // (no mid-letter wrapping) in a narrow docked console panel.
      "color:#91a889;font-size:8.5px;font-weight:bold;line-height:1.15;font-family:monospace;white-space:pre;",
      "background:#c96f52;color:#fbf8f1;padding:5px 10px;border-radius:5px;font-size:14px;font-weight:bold;",
      // No explicit colour on the message/postscript segments: they
      // inherit the console's own foreground, so they stay legible in
      // both light and dark DevTools themes (hard-coded ink vanished
      // on dark consoles).
      "font-size:13px;line-height:1.6;",
      "font-size:12px;font-style:italic;",
    );
  }, []);

  return null;
}
