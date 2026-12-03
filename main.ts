// Apakah semua air sama? - entry generator (Node 22, stdlib only).
// Emits one Indonesian line to $MAKEFUN_OUTPUT_DIR/entry.txt and checks
// the gate: plain ASCII text, 1-140 characters, exactly one line,
// not whitespace-only, then reads it back for a byte-for-byte match.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tidak: sama-sama H2O, tapi mineral, gas, dan polusi di dalamnya membuat air sumur, laut, dan botol tak pernah setara.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");

writeFileSync(target, LINE, "utf8");

const raw = readFileSync(target);
const onDisk = raw.toString("utf8");
if (onDisk.length < 1 || onDisk.length > 140) {
  throw new Error(`gate: length ${onDisk.length} outside 1-140`);
}
if (raw.length !== onDisk.length) {
  throw new Error("gate: non-ASCII bytes present");
}
for (const byte of raw) {
  if (byte < 0x20 || byte > 0x7e) {
    throw new Error(`gate: byte 0x${byte.toString(16)} is not printable ASCII`);
  }
}
if (/[\n\r]/.test(onDisk)) {
  throw new Error("gate: entry must be a single line with no newline");
}
if (onDisk.trim() === "") {
  throw new Error("gate: entry is only whitespace");
}
if (!raw.equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("verify: file bytes differ from the entry line");
}
console.log(`ok ${onDisk.length} chars, ${raw.length} bytes: ${onDisk}`);
