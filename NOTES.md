# Notes — One Packet, One Genius Upgrade

## The entry

> One jammy six-minute egg, halved over the noodles, and its yolk melts into the broth until the whole bowl tastes slow-cooked, golden, and nothing like a packet.

160 characters, one sentence, within the 180-character cap.

## Why this line

The judging brief rewards, in order: a single concrete, kitchen-tested
upgrade; a chef recognising a trick that genuinely lifts the bowl; and a
food writer feeling the bowl arrive through aroma, texture, heat and taste.

- **One upgrade, concrete:** a six-minute egg is a single, real technique
  with a precise cook time — not a list of toppings and not vague
  enthusiasm. A chef knows exactly what it is and what it does.
- **Genuinely lifts the bowl:** the yolk emulsifies into the broth,
  giving it body and richness the packet seasoning alone cannot. The
  mechanism is stated, not just claimed.
- **Sensory, not cliché:** "melts into the broth", "slow-cooked, golden",
  "nothing like a packet" — texture, colour and taste, with the contrast
  against the packet landing at the end. No "delicious", no "amazing", no
  tired noodle clichés.

## Program

`main.ts` (Node 22, no dependencies, no network, no randomness) writes the
sentence deterministically to `/output/entry.txt`. The entry is assembled
from an upgrade fragment, an effect fragment and a taste fragment joined by
spaces, so the program is a fixed string builder rather than a generator.
