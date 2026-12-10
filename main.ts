// Fastest Digit Counter — Node 22, stdlib only.
// Counts ONLY ASCII bytes 48-57 ('0'-'9') in the input and prints ten
// "<digit> <count>" lines, 0..9 in order, LF after every line.
// Grader mode: read /input/<id>.in, write /output/<id>.out.
// Fallback: read stdin, write stdout. MAKEFUN_INPUT_DIR /
// MAKEFUN_OUTPUT_DIR override the grader directories for local testing.
import * as fs from "node:fs";

function countDigits(buf: Buffer): number[] {
  const counts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  for (let i = 0; i < buf.length; i++) {
    const b = buf[i];
    if (b >= 48 && b <= 57) counts[b - 48]++;
  }
  return counts;
}

function render(counts: number[]): string {
  let out = "";
  for (let d = 0; d < 10; d++) out += d + " " + counts[d] + "\n";
  return out;
}

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
let files: string[] = [];
try {
  files = fs.readdirSync(inputDir).filter((f) => f.endsWith(".in"));
} catch {
  files = [];
}
if (files.length > 0) {
  const name = files[0];
  const id = name.slice(0, -3);
  const buf = fs.readFileSync(inputDir + "/" + name);
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outputDir + "/" + id + ".out", render(countDigits(buf)));
} else {
  const buf = fs.readFileSync(0);
  process.stdout.write(render(countDigits(buf)));
}
