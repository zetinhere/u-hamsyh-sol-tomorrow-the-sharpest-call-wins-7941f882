// SOL Tomorrow: The Sharpest Call Wins — make.fun program/v1 entry.
//
// Writes the one short SOL price call for tomorrow (5 Dec 2026) to
// /output/entry.txt. The call is grounded in live market reads (CoinGecko):
// build-time read 4 Dec 10:05 UTC — SOL $66.52, +1.28% over 24h, after
// Thursday's flush to $62-63; revision read 4 Dec 10:21 UTC — SOL $66.92,
// +2.22% over 24h, confirming the bounce is underway from $66-67 support.
// It is deterministic: the same text is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";

// One or two sentences, 1-300 chars (gate limit). Concrete target range,
// real market driver, checkable invalidation.
const CALL =
  "SOL closes tomorrow (5 Dec) between $68 and $70. Thursday's quantum-scare flush liquidated $56.5M of SOL longs, tagged $62-63, left RSI near 30 — and the +2.2% 24h bounce off $66-67 support toward the $67.50 Bollinger band is the sharpest read; a daily close under $62 proves it wrong.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL + "\n", "utf8");
console.log(`wrote /output/entry.txt (${CALL.length} chars)`);
