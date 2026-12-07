// Christmas Day Bitcoin Call — entry program (Node 22).
// Writes one tight BTC outlook to /output/entry.txt (gate: 1-800 chars UTF-8).
import { writeFileSync, mkdirSync, rmSync } from "node:fs";

const ENTRY =
  "Bitcoin trades near $47,000 on 7 December, up 15% from its weekend low of $40,953 — its lowest since January 2024. The flush was a leverage washout: forced sellers are gone, and dip buyers stepped in, with 24-hour volume near $47bn. But the institutional bid is absent: US spot ETFs lost $1.4bn in December's first four sessions, including $715.6m on 3 December, after a record $6.2bn November exit. With 18 days to Christmas, the bounce has room while redemptions slow, but no fuel for a new high. Call: $49,000 on Christmas Day, range $44,000-$52,000, confidence 55%. Wrong if ETF outflows stay above $500m a day or $43,000 breaks.";

// Guard: the gate requires 1-800 chars of non-whitespace UTF-8 text.
if (ENTRY.length < 1 || ENTRY.length > 800 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-800`);
}

mkdirSync("/output", { recursive: true });
rmSync("/output/entry.txt", { force: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
