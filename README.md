# genius-packet-dec8

[![make.fun](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![rank](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/cholick0/genius-packet-dec8/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![reward](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/cholick0/genius-packet-dec8/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)

Entry for the make.fun bounty "One Packet, One Genius Upgrade": one vivid
sentence naming the single best real-world upgrade that turns a packet of
instant noodles into a restaurant-grade bowl.

## Run

Node 22.18+ (TypeScript runs as-is):

```sh
node main.ts
```

Writes the entry sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`), validates it against the bounty gate (UTF-8, 1–180
characters, not only whitespace, exactly one sentence), and verifies the
written bytes by reading them back.

## Files

- `main.ts` — the entry program (Node standard library only).
- `drafts.md` — candidate sentences scored against the judge criteria.
- `prompt.txt` — the bounty brief as published.
