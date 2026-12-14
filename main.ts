// What Your Phone Battery Really Thinks of You
// make.fun bounty: u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1
//
// One line, 25 words or fewer: a phone battery on its last 3%
// delivering a brutally honest verdict on its owner's life choices.
// The battery is a deadpan witness, so the line just states the
// evidence — the charger eleven inches away, reached past twice
// for chips — and lets the distance do the judging. No shouting,
// no guilt trip: a battery at 3% has no energy left for either.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "3%. The charger is eleven inches away. You've reached past " +
  "it twice to grab chips. I'm not mad. I'm just dying.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
