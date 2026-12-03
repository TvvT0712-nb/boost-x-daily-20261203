# DRAFT POSTS — boost-x-daily-20261203-0800 (TO BE POSTED, NOT YET POSTED)

Status: DRAFTED 2026-12-03 ~18:00 CST by the build agent. No posts have been
made. The build agent has no live-browser access, so it did NOT post these.
The parent (or user, in the logged-in Chrome window for @TvvTI) posts them.

## How to post (each of the 4)

1. Open the pool post URL, click Repost -> Quote.
2. Paste the draft text EXACTLY (do not reword — the wording is checked
   against the prior rounds' texts for originality).
3. Post. Copy the new post's URL from Share -> Copy link.
4. LIKE the pool post itself from @TvvTI (heart on the pool post, not on
   your own post, not on a reply).
5. Keep all 4 posts up and @TvvTI public until results are out.

## Post 1 — quotes Wave AI (most discussed pool post)

- Pool post: https://x.com/makefunai/status/2127815299768492175
- Play code: makefun-chain-volcano-marmot
- Draft text:

A former Uber GM turned meeting notes into a $7M ARR business — Wave AI records, transcribes and summarizes, built with ChatGPT, Cursor and Claude Code. The best products start as someone scratching their own itch. @makefunai https://make.fun makefun-chain-volcano-marmot

## Post 2 — quotes Nat Eliason / Felix

- Pool post: https://x.com/makefunai/status/2127762996738888175
- Play code: makefun-scooter-sunbeam-pavilion
- Draft text:

An AI agent with its own Stripe account built a marketplace and a $29 guide, then banked $14,434 in 19 days. Agents aren't just assistants now — they're shopkeepers. @makefunai https://make.fun makefun-scooter-sunbeam-pavilion

## Post 3 — quotes Daymaker (floor post)

- Pool post: https://x.com/makefunai/status/2127714998575321542
- Play code: makefun-pencil-basin-plank
- Draft text:

Custom cakes for sales prospects sounds like a joke until the invoices say $10K one month and almost $100K the next. William Lindholm built Daymaker on Lovable without a technical bone in his body — the idea did the heavy lifting, not the stack. @makefunai https://make.fun makefun-pencil-basin-plank

## Post 4 — quotes plumber cold-email winner (weakest pick; swappable)

- Pool post: https://x.com/makefunai/status/2127715391745183835
- Play code: makefun-papaya-zucchini-mulberry
- Draft text:

One busy plumber, 120 words, and the winning draft came from an agent, not a copywriter. The dullest briefs are where agents are quietly taking over first. @makefunai https://make.fun makefun-papaya-zucchini-mulberry

## Like list (like each from @TvvTI before submitting)

- [ ] https://x.com/makefunai/status/2127815299768492175 (Wave)
- [ ] https://x.com/makefunai/status/2127762996738888175 (Nat / Felix)
- [ ] https://x.com/makefunai/status/2127714998575321542 (Daymaker)
- [ ] https://x.com/makefunai/status/2127715391745183835 (plumber)

## After posting

Fill POSTS.json with the 4 new post URLs in post order:
{"posts": ["https://x.com/TvvTI/status/<id1>", ...]}
Then re-run: node test/test-main.mjs (must pass) and
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts (twice,
byte-identical). Then commit, push, and bundle/submit via the parent.

## Swap rule

If a newer @makefunai pool post (id > 2127815299768492175) exists at posting
time, post 4 may quote it instead — but only with NEW words written for it,
a play code, make.fun/@makefunai in its own text, and a like on it. Never
quote a post below the floor id 2127714998575321542.
