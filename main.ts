// The Funniest One-Line Excuse for Being Late
// make.fun bounty u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010
// Node 22, stdlib only. Writes one line — the excuse — to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: left early, took the shortcut, and still lost to farm logistics.
// Dry, specific, surprising — a whole house, hauled at tractor speed.
const ENTRY =
  "I left early, took the shortcut, and got stuck behind a tractor hauling a house. A whole house.";

// Gate guard: the entry must be 1-120 chars of non-whitespace UTF-8 text,
// exactly one line. Fail loudly instead of writing an invalid entry.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 120 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(`entry length ${ENTRY.length} fails the 1-120 char gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
