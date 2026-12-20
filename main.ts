import { mkdirSync, writeFileSync } from "node:fs";

// One line, 109 characters: private gossip that lands in the family group.
const line =
  "Between us, your sister's soup needs salt and her husband needs a job. WHY did she just reply 'thanks, Mom'??";
const entry = line + "\n";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  writeFileSync("./entry.txt", entry, "utf8");
}
