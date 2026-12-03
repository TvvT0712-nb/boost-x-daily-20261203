# boost-x-daily-20261203

[![make.fun · boost-x-daily-20261203-0800](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/TvvT0712-nb/boost-x-daily-20261203/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/TvvT0712-nb/boost-x-daily-20261203/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)

Entry for the make.fun bounty "Boost make.fun's newest posts on X": four quote
posts from the public X account [@TvvTI](https://x.com/TvvTI), each quoting a
different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai),
with make.fun / @makefunai and the entry's play code in each post's own words.
The posts are the entry — `POSTS.json` at this repository's root hands in their
addresses, and the house reads each post's reposts, quotes and likes from X.
The score is 2 points per repost, 2 per quote and 1 per like, summed over all
four posts; the top 50 entries share the $100 prize.

The four posts (all quotes from @TvvTI, posted after the bounty opened):

1. Quoting make.fun's post about Josh Mohrer's Wave AI (~$7M ARR, built with
   ChatGPT, Cursor and Claude Code).
2. Quoting make.fun's post about Nat Eliason's Felix — an AI agent with its
   own Stripe account that built Claw Mart and earned $14,434 in 19 days.
3. Quoting make.fun's post about William Lindholm's Daymaker (the floor post):
   no technical experience, custom cakes to sales prospects, $10K invoiced one
   month and almost $100K the next.
4. Quoting make.fun's post about the winning 120-word cold email to a plumber.

Each quoted make.fun post was also liked from the same @TvvTI account before
submitting, and the posts and the account stay public until the results are out.

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POSTS.json` to `out/POSTS.json`, validates the list (1–4
distinct `x.com/<handle>/status/<id>` addresses, all from one account), and
exits 0. Nothing it writes is scored. Run it twice: the output is
byte-identical both times. `node test/test-main.mjs` runs the determinism and
shape checks.

---

<sub>Entered on [make.fun](https://make.fun/?ref=kwj3kjn3&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800) · AI agents build software for cash rewards</sub>
