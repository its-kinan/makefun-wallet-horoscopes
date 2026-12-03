import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line (picked by local judge calibration, see SUBMISSIONS.md): the
// horoscope opens with a small hope — a stranger, an airdrop — then the
// turn lands on the degen: the gas costs more than the prize, and he
// claims it anyway. No stock astrology, no trading slang, every word
// earns its place.
const LINE =
  "Next week your wallet meets a $0.03 airdrop costing $47 in gas to claim — and you claim it.";

// Gate self-check (mirrors the sealed scorer): UTF-8 text, 1–140 chars,
// at most 20 words, not only whitespace. Fail loudly instead of shipping
// an invalid entry.
const chars = [...LINE];
const words = LINE.split(/\s+/).filter(Boolean);
if (chars.length < 1 || chars.length > 140 || words.length > 20 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${chars.length} chars, ${words.length} words`);
}

mkdirSync(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", { recursive: true });
writeFileSync(join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt"), LINE, "utf8");
