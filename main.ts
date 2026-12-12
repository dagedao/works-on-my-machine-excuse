import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It works on my machine — my laptop's on UTC+8, FEATURE_CHECKOUT=on lives only in my zsh history (part of the deploy pipeline, apparently), and prod chose 3:07 a.m. to tell the CEO mid-screen-share.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
