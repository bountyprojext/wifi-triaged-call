/**
 * wifi-triaged-call
 *
 * A one-line confession from an overworked router: the dropped call was
 * not an accident, it was a triage decision made at 2:13 a.m. under
 * microwave fire. Deterministic — same line on every run.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// The confession itself, kept as a single literal so it can never drift.
const routerConfession: string =
  "At 2:13 a.m. I blinked amber 41 times, carried 38 devices, lost channel 6 to the neighbour's burrito microwave, then played dead—your call wasn't dropped, it was triaged.";

function assertGateLength(line: string): void {
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`entry length ${length} outside ${MIN_CHARS}-${MAX_CHARS} gate`);
  }
}

function persistLine(line: string): void {
  try {
    mkdirSync(dirname(ENTRY_PATH), { recursive: true });
    writeFileSync(ENTRY_PATH, `${line}\n`, "utf8");
  } catch {
    // /output may be read-only outside the judging sandbox; the printed
    // line below is the fallback copy, so a failed write is not fatal.
  }
}

function main(): void {
  assertGateLength(routerConfession);
  persistLine(routerConfession);
  console.log(routerConfession);
}

main();
