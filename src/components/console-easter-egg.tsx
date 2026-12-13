"use client";

import { useEffect, useRef } from "react";

// Console easter egg (from the Angular site): HELLO block letters
// filled with repeating "Hello" text, plus styled invite segments.
const FONT: Record<string, string[]> = {
  H: ["#...#", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  E: ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
  L: ["#....", "#....", "#....", "#....", "#....", "#....", "#####"],
  O: [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
};

// HELLO block letters; lit pixels filled with a "Hello" stream, so
// fragments like "lloHe" appear as in the original art.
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
      // Sage reads on dark DevTools too; fixed size avoids mid-letter wrap.
      "color:#91a889;font-size:8.5px;font-weight:bold;line-height:1.15;font-family:monospace;white-space:pre;",
      "background:#c96f52;color:#fbf8f1;padding:5px 10px;border-radius:5px;font-size:14px;font-weight:bold;",
      // Message segments inherit the console foreground (both themes).
      "font-size:13px;line-height:1.6;",
      "font-size:12px;font-style:italic;",
    );
  }, []);

  return null;
}
