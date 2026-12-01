// Pitch a Game in One Line — entry program (program/v1, node22).
// Writes one original game pitch line (1-140 UTF-8 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Retired Dragon Inn: the dungeon boss you slew runs a bed-and-breakfast for the heroes who killed him — one bad review costs him a scale.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
