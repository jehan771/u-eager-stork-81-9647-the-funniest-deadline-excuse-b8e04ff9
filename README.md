# The Funniest Deadline Excuse

One spoken excuse line for a missed deadline — a toddler, a renamed file, and professional jealousy.

[![Competition](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/jehan771/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/jehan771/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)

## Entry

> My toddler renamed the file final_FINAL_v9 and deleted it out of professional jealousy, so here we are.

103 characters, one line. Built for the judge's brief, in order: a real excuse for a missed deadline, a surprise laugh ("professional jealousy"), a concrete human detail (the renamed file), wording a real person would say out loud ("so here we are"), and fresh wording — no dog-ate-my-homework, no dead Wi-Fi.

## How it works

`main.ts` (Node 22+, standard library only) writes the line to `/output/entry.txt`. Deterministic: the same bytes on every run, no network, no randomness. A built-in length guard throws if the line ever exceeds the 120-character cap.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Development notes

- v1 was a cat-on-the-keyboard line (106 chars). It scored lower on freshness — cat-on-keyboard is a familiar gag — so v2 switched to the toddler line after scoring 8 candidates against the judge's five criteria.
- A third-beat variant ("asked for a raise") was tried and dropped: it ends on the weaker, more familiar element instead of the strongest punchline.
