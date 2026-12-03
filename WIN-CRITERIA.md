# WIN CRITERIA — boost-x-daily-20261203-0800

Bounty: "Boost make.fun's newest posts on X", $100 / 50 paid places (1st $20).
Opens 2026-12-03T08:00:00Z, closes 2026-12-04T08:00:00Z. Score = sum over the
entry's posts of (2 x reposts + 2 x quotes + 1 x like). Views break exact ties,
then earlier receipt. Floor post: https://x.com/makefunai/status/2127714998575321542
(Dec 1, William Lindholm / Daymaker). Pool = @makefunai posts with id >= floor.

## Research conclusions (verified via FxTwitter public reads, 2026-12-03 ~09:56 UTC)

- Leaderboard (live, unofficial): 50+ entries already; rank 1 @loc-nguyen
  "Two quote posts boosting make.fun", score 96. Bar to place is low and
  moving — most entries score in single digits. Prior rounds' @TvvTI posts
  got 0 likes / 0 reposts / 0 quotes and 2–5 views each, yet both placed:
  with a 0-follower account the realistic lever is NOT engagement we cannot
  buy, it is (a) posting early so the receipt is early in the score-0 tie,
  and (b) quoting the most-viewed pool posts so our quotes surface in their
  quote lists and pick up views.
- Verified in-pool posts and their pool-side engagement (likes / quotes / views):
  1. Wave AI — 2127815299768492175 — Josh Mohrer, ex-Uber NYC GM, Wave AI
     records/transcribes/summarizes, ~$7M ARR — 395 / 420 / 31,598. Most discussed.
  2. Nat Eliason / Felix — 2127762996738888175 — agent with its own Stripe
     account, built Claw Mart + $29 guide, $14,434 in 19 days — 347 / 349 / 23,059.
  3. Daymaker (floor) — 2127714998575321542 — William Lindholm, no tech
     experience, custom cakes to sales prospects, $10K -> ~$100K invoiced
     — 255 / 289 / 15,788.
  4. Plumber cold email — 2127715391745183835 — thread reply under the floor
     post, agents wrote the winning 120-word cold email — 41 / 51 / 3,406. Weakest.
- NOT in pool (id below floor — must never quote for this bounty):
  Tyler Yin / AI Designer 2127677216289063286 and the frontend post
  2127677534443913409. Both were quoted in the Dec 1 round under that round's
  earlier floor; reusing them here would fail the gate.
- Prior rounds' post texts (fetched verbatim, must not repeat):
  Dec 1 (EN, code makefun-mittens-frosting-catfish): cold-email plumber text,
  "No tech experience, built an app with AI, invoiced $100K...", frontend text,
  "A few words in, a full UI out — and $7.7K/month recurring...".
  Dec 2 (ZH, code makefun-lamb-spindle-radio): Wave/recording-transcription text,
  agent-Stripe/marketplace text, $10K->$100K text, AI-design-tool text.
  New texts must differ in words (links, @makefunai, play code set aside,
  case/punctuation/emoji ignored) from all eight.
- No Dec 2–3 @makefunai posts could be enumerated from here (x.com blocked
  for text fetch; search did not surface tweet URLs). The four picks above are
  verified in-pool. If a newer pool post exists at posting time, the poster
  may swap the weakest pick (#4 plumber) for it — never swap in a post below
  the floor, and never reuse the same pool post twice in the list.

## Win criteria

1. QUOTE, never plain repost: each of the 4 posts uses Repost -> Quote on a
   DIFFERENT pool post above; one post of ours per pool post.
2. All 4 from the single public account @TvvTI, posted after the opening
   (2026-12-03T08:00:00Z) and before the deadline (2026-12-04T08:00:00Z).
3. Each post's own text carries make.fun (written out) AND @makefunai, plus
   exactly one of this bounty's play codes (any of the 4 passes; use a
   different code per post): makefun-chain-volcano-marmot,
   makefun-scooter-sunbeam-pavilion, makefun-pencil-basin-plank,
   makefun-papaya-zucchini-mulberry.
4. Each post's words are original and written for its pool post: fresh
   English, distinct from each other and from all 8 prior-round texts above.
   No reused sentence, no template with only the noun swapped.
5. LIKE each answered @makefunai post from @TvvTI (the pool post itself, not
   a reply) before submitting; keep the like and the posts up, account public,
   until results are out.
6. Pick pool posts with live discussion (Wave > Nat > Daymaker > plumber in
   that order) so the quotes surface where people already look; post early —
   ~14h of accumulation beats a late perfect pick, and an early receipt wins
   score-0 ties.
7. POSTS.json: list form {"posts": [...]}, exactly 4 distinct
   https://x.com/TvvTI/status/<id> URLs, in the order posted.
8. main.ts: Node 22, stdlib only, exit 0, run twice -> byte-identical output.
   No network, no eval, no child_process, no secrets, no env-driven code.
9. Repo: created after the opening under TvvT0712-nb, MIT LICENSE,
   .makefun/owner.json with wallet 9eL3TdDYvDGrxPqwn7vPt1MQhDGoGXpFmy6sPrL1KoPS,
   README with the 3 badge lines for this slug.
10. No bought/botted/self-made engagement, no duplicate posting, no
    re-posting the same words after a delete. If a post is gate-refused for
    its text, re-post with NEW words and re-submit the whole list.
