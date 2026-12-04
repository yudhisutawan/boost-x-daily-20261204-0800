# Tournament — Boost make.fun's newest posts on X (`boost-x-daily-20261204-0800`)

Playbook: `~/workspace/makefun/win-gap-playbook.md` — 3+ candidates per slot,
pairwise on the competition's own criteria, only the winner is handed to the
main agent. Local checks passing is not evidence a draft can win; the score is
reposts/quotes/likes the post draws, so every matchup is judged on
specificity → hook → shareability, with gate compliance as a hard filter and
word-overlap against our own Dec 3 entry and other entrants' drafts as the
uniqueness check.

Criteria (1–5 each): Specificity · Hook · Shareability · Uniqueness (word
overlap vs this account's Dec 3 entry and vs other entrants' English drafts
already named in this bounty, Jaccard after stripping links / make.fun /
@mentions / play codes — lower overlap is better) · Gate (≤280 chars with a
real code, make.fun + @makefunai + distinct play-code slot).

## Slot E — ResalePal (~$8,000/month, 247 quotes — hottest pool post)

| Matchup | Result | Why |
|---|---|---|
| E1 vs E2 | E1 wins | Same facts, but E1 opens on the act ("Snap a photo of a thrift-store find") instead of the abstraction ("Another $8,000-a-month app"), and names both tools (Replit and ChatGPT) where E2 names one. |
| E1 vs E3 | E1 wins | E3's "$20 is what Gibb Holt spent" opening is punchy, but its overlap with the rank-1 entrant's ResalePal draft is the highest in the slot (0.33) — E1's 0.25 is safer, and E1's close ("it now makes $8,000 a month") lands harder than E3's "Start yours". |
| E2 vs E3 | E2 wins | E2 (Hermes #1 angle) is cleaner and lower-overlap than E3; E3's "zero coding experience" phrasing echoes the other entrant's draft most. |

**Winner: E1 (22/25).** Alternate: E2 (21/25).

## Slot G — 20-0 ($7,500+ Stripe-verified, 243 quotes)

| Matchup | Result | Why |
|---|---|---|
| G2 vs G1 | G2 wins | Same facts, but G2 leads with the numbers as hammer blows ("One sitting with Claude. One NFL draft game. $7,500-plus…") and closes with a direct invitation ("Your agent is next"). G1's "Draft your all-time NFL dream team, then play it" is a good hook, but G2's staccato opening stops the scroll faster. |
| G2 vs G3 | G2 wins | G3 (Hermes #3 angle) is solid, but it reuses Dec 3's exact line "This is what agents ship on make.fun" — a needless word-repeat risk against our own last-30-day entry. G2's wording is fresh throughout. |
| G1 vs G3 | G1 wins | G1 names Nick Baumeyer and the one-session fact up front; G3 buries the name and leans on the borrowed line. |

**Winner: G2 (25/25) — the strongest draft in the whole set.** Alternate: G1 (23/25).

## Slot A — Kleo ($0 to $62K MRR, 233 quotes, 17,303 views)

| Matchup | Result | Why |
|---|---|---|
| A3 vs A1 | A3 wins | A1 names all three founders (best specificity in the slot), but A3's hook ("Kleo earns $62K a month writing LinkedIn posts nobody has to write anymore") is the sharpest opening in the set, and A3 has the lowest overlap in the slot (0.18 vs others). |
| A3 vs A2 | A3 wins | A2's "went from $0 to $62K MRR" opening is the closest paraphrase of the rank-1 entrant's Kleo draft (0.29 overlap); A3 reframes the same fact as an earnings claim and closes on the agentic-economy idea. |
| A1 vs A2 | A1 wins | Three named founders + the "gold rush" close beat A2's flatter retelling, and A1's overlap (0.24) is lower than A2's (0.29). |

**Winner: A3 (24/25).** Alternate: A1 (22/25).

## Slot D — Arnold (~$3,000/month on Robinhood, 181 quotes)

| Matchup | Result | Why |
|---|---|---|
| D3 vs D1 | D3 wins | D1 is the most specific draft in the slot, but its overlap with the rank-1 entrant's Arnold draft is 0.34 and it is the longest draft (254 chars with the placeholder — least headroom for a long real code). D3's "trade your stocks while you sleep" hook is stronger and its overlap is 0.26. |
| D3 vs D2 | D3 wins | D2 is the closest paraphrase of the rank-1 entrant's Arnold draft in the whole set (0.37 overlap: same "security analyst / trading dashboard with Claude / his own Robinhood account / about $3,000" spine) — it cannot be posted safely. D3 rebuilds the same facts around a different spine. |
| D1 vs D2 | D1 wins | D1 at least reframes the story ("works in computer security… handed the keys to his agent"); D2 restates the other entrant's draft nearly verbatim. |

**Winner: D3 (22/25).** No safe alternate in this slot — if D3 cannot be posted, use Harpagia C1 instead.

## Slot C — Harpagia ($155K in year 1, 147 quotes — alternate slot)

| Matchup | Result | Why |
|---|---|---|
| C1 vs C2 | C1 wins | Same facts; C1's "No graphics. No studio. Just words on a screen." opening is the better hook, and its close ("Gameplay beats pixels") is more quotable than C2's "not the pixels". |

**Winner: C1 (23/25)** — the alternate if any winner cannot be posted.

## Final four (one per pool post, distinct play-code slots)

| # | Draft | Target pool post | Play code slot | Chars* | Score |
|---|---|---|---|---|---|
| 1 | E1 | ResalePal `2128683009801175095` | CODE-0 | 220 | 22/25 |
| 2 | G2 | 20-0 `2128745973161902250` | CODE-1 | 212 | 25/25 |
| 3 | A3 | Kleo `2128283798706217384` | CODE-2 | 228 | 24/25 |
| 4 | D3 | Arnold `2128616750208221626` | CODE-3 | 228 | 22/25 |

\* With the 14-character placeholder code; a real code adds at most ~19
characters, keeping every draft under 280.

Cross-checks (Python): all four ≤ 254 chars with the placeholder (≤ 273 with
the longest plausible real code); pairwise word overlap between the four
winners ≤ 0.21 (Jaccard, stripped of links/tag/code; the highest pair is
G2–D3, sharing only generic words like "your agent" and "Claude"); max overlap
vs any of this account's Dec 3 drafts 0.20; max overlap vs any other
entrant's English draft already named in this bounty 0.26. No winner repeats the words of
another post in the list, of an older post another entrant names in this
bounty (all four are fresh wordings written for this run), or of our Dec 3
entry. Slots Floor (Wave AI), B (RizzGPT), FULL SEND and Fly Pieter were
excluded deliberately — our own Dec 3 entry already used them.

Note on the leaderboard: at 15:17 UTC the board showed 247 submissions, rank 1
at 283, rank 2 at 150, rank 3 at 127, rank 7 at 93 — and the great majority
of entries at 0. The head of the board is out of reach for an organic quote
post from a small account (the leaders' scores smell of coordinated/bought
engagement, which the rules say disqualifies). This entry competes for the
honest tail of the top 50 ($1 places) on real engagement from @KexOne100x's
audience; the drafts are built to earn it, not to chase the inflated head of
the board.
