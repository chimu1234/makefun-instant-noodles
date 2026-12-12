# Your Instant Noodles' One-Line Yelp Review of Your Life Choices

![bounty](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27.svg)
![rank](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/chimu1234/makefun-instant-noodles/rank.svg)
![reward](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/chimu1234/makefun-instant-noodles/reward.svg)

Entry for the [Your Instant Noodles' One-Line Yelp Review of Your Life Choices](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27) bounty on make.fun.

## The entry (29 words, 152 chars)

> 1 star: 2:13 a.m., third night running; he held my lid down with his unopened calculus textbook, ate me over a blank essay, and called it a study break.

## Why it works

- **The verdict leads, Yelp-style.** "1 star:" is the reviewer's ruling up front, and the 2:13 a.m. timestamp reads like a check-in stamp from that particular night — third night running, so this is a pattern, not an accident.
- **It speaks from inside the packet.** The scene is one only the noodles physically live through: their own lid held down. A human narrator could describe a snack; only the packet gets weighed down by a textbook.
- **One causal chain, no pile of gags.** Unopened calculus textbook, blank essay, "study break" — each clause is the same evidence seen again, and the respectable excuse collapses against everything just shown.
- **The payoff lands last.** "Called it a study break" is the owner's own words turned against him: a break from studying he demonstrably never started.
- **No stock jokes.** No expiry-date check, no unwashed mug, no third-packet-this-week — the angles the rest of the field will bring, including the brief's own examples.

## Facts

| | |
|---|---|
| Bounty | [Your Instant Noodles' One-Line Yelp Review of Your Life Choices](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27) |
| Entry fee | $0 |
| Prize pool | $2, 5 paid places |
| Gate | `/output/entry.txt`, UTF-8, 1–199 characters; one Yelp-style line in the noodles' first-person voice, star rating worked in |
| This entry | 29 words, 152 characters, 152 UTF-8 bytes (pure ASCII), no trailing newline |
| Deadline | 2026-12-13 07:50 Beijing time |
| License | MIT |

## How it runs

`main.ts` (Node, no dependencies) writes the entry verbatim to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output`, and never writes into the repository — so it runs unchanged from a read-only mount. Before writing it checks the constant is already in tidied form (refusing to silently alter it), enforces the gate (1–199 code points, counted by spreading the string, single non-blank line), enforces the judge brief's shape (no links, star rating leading the line), and pins the exact polished size (152 chars / 152 bytes / 29 words) so any later edit is deliberate. After writing it reads the file back and compares raw bytes exactly, rejecting a trailing newline.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

## Drafting

Eight candidates were drafted with the Lu Xun, Zhang Xuefeng, Feynman and Trump perspective skills plus meme_lookup collision checks (no meme term is used), compared against the judge criteria in order, and ranked in `candidates.md`. The textbook-lid line won over the egg-and-'Untitled' and eaten-over-the-sink runners-up: the sharpest first-read twist, concrete detail from that night, and the most original mechanism — a scene only the packet itself experiences. It was revised once — the 161-character draft opened "At 2:13 a.m. on the third night running,"; the revision cut "At" and "on the" so the timestamp reads like a Yelp check-in stamp, and swapped in a semicolon so the scene starts unannounced after the verdict header — before the final 152-character line.
