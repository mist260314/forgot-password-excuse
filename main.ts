// Forgot Your Password Again: The One-Line Excuse — make.fun entry,
// written to entry.txt.
//
// The joke is a security measure that succeeded against its owner:
// a 2 a.m. password change meant to outsmart hackers has locked out
// exactly one person, who is now reduced to guessing variations of
// a childhood dog's name. The escalating capitalizations are the
// visual punchline — anyone who has been locked out has typed them.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// "2 a.m." is when every bad security decision feels brilliant, and
// the dog's name in desperate capitalizations is the guessing ritual
// every locked-out person recognises. No stock passwords, no
// "I forgot" shrug — the excuse is that the defence worked.
const LINE =
  "I changed it at 2 a.m. to outsmart hackers, and it worked " +
  "perfectly: the only person locked out is me, now typing my " +
  "childhood dog's name in increasingly desperate capitalizations.";

const MAX_CHARS = 220;

const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the excuse is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be one line" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  {
    // "2 a.m." carries periods that are not sentence breaks.
    ok: (t) =>
      t
        .replace(/\ba\.m\./g, "am")
        .split(/[.!?]+/)
        .filter((part) => part.trim().length > 0).length === 1,
    why: "exactly one sentence",
  },
  {
    ok: (t) => t.toLowerCase().includes("hackers"),
    why: "the hackers are who the change was meant to stop",
  },
  {
    ok: (t) => t.toLowerCase().includes("childhood dog"),
    why: "the guessing ritual needs its dog",
  },
  {
    ok: (t) => t.toLowerCase().includes("capitalizations"),
    why: "the desperate capitalizations are the punchline",
  },
  {
    ok: (t) => t.toLowerCase().includes("locked out"),
    why: "the lockout is the consequence",
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`forgot-password-excuse entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`forgot-password-excuse: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
