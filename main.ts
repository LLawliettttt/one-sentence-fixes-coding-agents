// One Sentence That Fixes Coding Agents
// Writes a single system-prompt sentence to /output/entry.txt.

import { closeSync, mkdirSync, openSync, writeSync } from "node:fs";

function buildSentence(): string {
  const rule = "Do not call any task done";
  const proof =
    "until you have run the exact test command for the changed code and quoted its passing output";
  const disclosure = "listing anything still unverified";
  return `${rule} ${proof}, ${disclosure}.`;
}

mkdirSync("/output", { recursive: true });
const fd = openSync("/output/entry.txt", "w");
try {
  writeSync(fd, buildSentence(), null, "utf8");
} finally {
  closeSync(fd);
}
