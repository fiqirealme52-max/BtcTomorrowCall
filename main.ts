import { mkdirSync, writeFileSync } from "node:fs";

const DIRECTION =
  "Bitcoin climbs from $47,600 toward $49,500 within 24 hours";
const CATALYST =
  "as BlackRock, Coinbase and Fidelity backing quantum-resistant signatures ends the quantum-selloff fear and a market 84% short on KuCoin squeezes through the $48,750 high on short-covering volume";
const INVALIDATION =
  "The slide bottomed at $40,833 on Saturday after a 21% weekly drop, and the call is dead if BTC closes an hour below $46,000, the 24-hour low.";
const TEXT = `${DIRECTION} ${CATALYST}. ${INVALIDATION}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
