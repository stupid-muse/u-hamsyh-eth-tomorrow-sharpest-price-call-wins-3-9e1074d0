// ETH Tomorrow: Sharpest Price Call Wins $3.
// Writes one short ETH forecast to /output/entry.txt.
// Deterministic: the forecast text is a fixed string; no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "ETH reclaims $1,400 tomorrow. Dec 5 flushed $604M of leveraged longs, funding flipped marginally negative so shorts pay to hold, and ETF selling halved from $155M to $70M in a day — the forced selling is spent, and the spark, the OpenAI quantum claim, was denied the same evening. With BTC stabilising above $42,000, the crowded short side covers into thin weekend liquidity and ETH mean-reverts to $1,400. Wrong if ETH closes tomorrow below $1,242, the flush low.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
const n = [...ENTRY].length;
if (n < 1 || n > 600) {
  console.error(`entry.txt must be 1-600 chars, got ${n}`);
  process.exit(1);
}
console.log(`wrote /output/entry.txt (${n} chars)`);
