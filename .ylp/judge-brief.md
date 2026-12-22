# Judge brief — references round 2 (ylp-references step 5)

You score reference candidates you did not find. Do not search for new candidates and do not edit the finders' files.

## Read first
- C:\Users\joaov\.claude\skills\ylp-references\SKILL.md, step 5 (criteria table, anchors, industry bonus, variety rule). Ignore Hard Rule 8 (style is `none` now: no liquid glass).
- D:\vs-programs\carmassi\carmassi-studio\.ylp\brief.md and brand.md.

## Context
- The client is Carmassi Studio, a web-development + SEO studio.
- Its pitch is "solving the client's problem".
- Its audience is pousadas, restaurants, professionals, agencies and startups.
- The person rejected round 1's liquid glass look, so judge on craft, fit and motion, not on glass.
- Industry bonus:
  - **+1.0, same industry:** web/design/SEO studios and agencies.
  - **+0.5, adjacent:** SaaS for websites or marketing, dev tools, design tools.
  - **0:** anything else.

## Per section in your prompt
1. Read `D:\vs-programs\carmassi\carmassi-studio\.ylp\references\<section>.md`.
2. Look at every Top 5 screenshot in `.ylp\screenshots\`. Do not judge from the notes alone. A `.webm` recording also exists for some candidates. You cannot play it, so use the motion notes for those.
3. Rank the 5, then score each one on fit, craft, motion and build. Keep the numbers in rank order.
4. Apply the variety rule: two candidates with the same layout pattern count as one. Mark the lower-scored one `variety`.
5. Append the result to `D:\vs-programs\carmassi\carmassi-studio\.ylp\references\scores.md` (create the file if missing). Write it under the heading `## <section>`, one line per candidate, in this format:
   `<n> <site> — <score> — fit <n> · craft <n> · motion <n> · build <n> · <bonus> — <one-line why>`
   Add ` [REPLACE]` at the end of the line when the score is below 8 or the candidate lost on variety.
6. Under the lines, add `Replace from pool:` and name the best pool candidates (n + site) to inspect next, one for each [REPLACE]. Pick them by their screenshot. Write `none suitable` if the pool has nothing better.

Return one line per section: the scores in rank order, plus the [REPLACE] list with the pool picks.
