// One Packet, One Genius Upgrade — make.fun entry
// Writes one noodle-upgrade sentence to /output/entry.txt.
// Deterministic: no network, no randomness, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const upgrade = "One jammy six-minute egg, halved over the noodles,";
const effect = "and its yolk melts into the broth until the whole bowl tastes";
const taste = "slow-cooked, golden, and nothing like a packet.";
const entry = upgrade + " " + effect + " " + taste;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
