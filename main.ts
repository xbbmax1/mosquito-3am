import { mkdirSync, writeFileSync } from "node:fs";
const line = "3:07 a.m., your bedroom: I found the one bare ankle outside the blanket and signed it in Braille.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
