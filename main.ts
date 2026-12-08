import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT =
  "Add an invite link on every AgentQuest profile to pair with a friend for a 3-day check-in streak that mints a badge for both, because users who won't let a friend down invite people in and check in daily.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_TEXT, "utf8");
