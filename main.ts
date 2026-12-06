// Rebuild 2026-12-07; entry text unchanged from the original submission.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "This migration is additive only, and the old code path will keep working until Monday, probably.";
const MAX_CHARS = 140;

function audit(text: string): void {
  if (!text || text.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (Buffer.byteLength(text, "utf8") > MAX_CHARS * 4) {
    throw new Error("entry is too long in bytes");
  }
}

audit(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n");
const bytes = Buffer.byteLength(ENTRY, "utf8");
console.log(`chars: ${ENTRY.length}, bytes: ${bytes}`);
