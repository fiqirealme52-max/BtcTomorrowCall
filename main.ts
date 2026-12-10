// Writes a one-line BTC price call (close at $49,750 tomorrow) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin closes at $49,750 tomorrow as buyers defend $48,000 support and short covering lifts price back toward $50,000.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY);
