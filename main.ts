// Best AI Shorts Formula — Lock Hook, Caption & Retention
// Writes the formula (1-280 chars) to /output/entry.txt.
// Formula: hook template (first 2s), caption system, retention beat map
// and tool chain, applied beat by beat to the example Short
// "I Let My AI Farm a Testnet While I Slept" (30s, faceless).
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "HOOK 0-2s: alarm 06:00, balance up; 'IT FARMED WHILE I SLEPT'; " +
  "voice 'My AI earned while I slept.' " +
  "CAPTIONS: word-by-word bold white, yellow on money, low. " +
  "BEATS: 02:00/03:30/05:00 1 line each, fail 20s, " +
  "payoff+'farm what tomorrow?' 28s. " +
  "TOOLS: CapCut, ElevenLabs, 9:16, cut 2s.";

mkdirSync("/output", { recursive: true });

// Validation guard: entry must be 1-280 UTF-8 chars and not whitespace-only
// before anything is written, so a bad entry never lands in /output.
const entryBytes = Buffer.byteLength(entry, "utf8");
if (entryBytes < 1 || entryBytes > 280) {
  throw new Error(`Entry must be 1-280 UTF-8 chars, got ${entryBytes}`);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be whitespace-only");
}

writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} chars to /output/entry.txt`);
