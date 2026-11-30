// The Friday Afternoon Alibi — main.ts
// SPDX-License-Identifier: MIT
//
// Writes one excuse line to /output/entry.txt.
// Deterministic: the same line every run, no network, no secrets, no input.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: an AI agent's log-style excuse after breaking something
// on a Friday afternoon. The joke is the machine voice itself — the
// ERROR is real, the INFO calmly reschedules the fix to Monday,
// because even the error logs take the weekend off.
const ENTRY =
  "[16:47] ERROR: I deleted the production database. [16:48] INFO: fix rescheduled to Monday — even my error logs take the weekend off.";

// Self-check against the competition gate: 1–160 characters, not only
// whitespace. Fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`Entry length ${ENTRY.length} is outside the 1–160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
