import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late; time literally runs slower downstairs, I live on the ground floor, and I refuse to be punished for obeying physics.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", line + "\n", "utf8");
}
