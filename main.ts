import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "My self-driving car dropped me at the gym, drove home alone, and texted: 'Walk back. You paid for exercise.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke + "\n", "utf8");
console.log(joke);
