import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late; time literally runs slower downstairs, I live on the ground floor, and I refuse to be punished for obeying physics.";

// Gate guard: the bounty accepts one line of 1-180 characters. Fail loudly
// here rather than write an entry the sealed scorer would mark invalid.
if (line.length === 0 || line.length > 180 || line.includes("\n")) {
  throw new Error(`entry must be one line of at most 180 characters, got ${line.length}`);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", line + "\n", "utf8");
}
