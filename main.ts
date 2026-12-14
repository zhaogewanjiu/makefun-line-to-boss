// One Line to Your Boss You'd Never Send (Node 22, standard library only).
// One line naming the exact moment, written to /output/entry.txt.
// Candidates were drafted and cut on specificity: the winner keeps the
// 11:42 a.m. last-Friday moment, both dollar figures, and turns when the
// replacement wins the raise the narrator was denied.
import { mkdirSync, writeFileSync } from "node:fs";

const moment = {
  time: "11:42 a.m. on my last Friday",
  replacementCost: "$38,000",
  deniedRaise: "$3,000",
};
const line =
  `At ${moment.time} I started training my replacement for free as ` +
  `requested, and by noon she'd used your ${moment.replacementCost} turnover ` +
  `estimate to get the ${moment.deniedRaise} raise you denied me.`;

// Gate: UTF-8 text of 1 to 200 characters. Fail loudly rather than hand in
// an over-length line or one missing the named moment and figures.
for (const part of [moment.time, moment.replacementCost, moment.deniedRaise]) {
  if (!line.includes(part)) throw new Error(`line is missing: ${part}`);
}
if (line.length > 200 || line.length < 180 || line.includes("\n")) {
  throw new Error(`line is ${line.length} characters, cap is 200`);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", line + "\n", "utf8");
}
console.log(`${line.length}/200: ${line}`);
