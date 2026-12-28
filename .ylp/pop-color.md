# Pop colour (violet) — usage rules, 2026-12-22

Token: `--pop` / `--pop-foreground` (Tailwind `text-pop`, `bg-pop`, `border-pop`, `fill-pop`, `stroke-pop`…), in `src/styles/global.css`.
Light `#6a45f0` (on paper), dark + stage `#a48dff`. Inside a graphite panel that is NOT a `stage` element in the light theme, scope it with `class="dark"` on the element (e.g. `<span class="dark text-pop">`) so the bright variant is used.
Lime (`primary`) stays the brand + action colour. Violet is lime's complement on the colour wheel: the eye goes there first, so it must mark only what matters most.

## Rules
1. **One violet moment per section, at most** (two only when they are the same idea, e.g. a word and its matching marker). Some sections get none: that is fine.
2. **Violet = the single most important thing to notice in the section**: the key word of a headline, the key number/result, a live status, the active state of the current item. Ask: "what must the visitor remember from this section?" and mark only that.
3. **Never on actions**: buttons, links, CTAs, form submit and hover states stay lime/foreground. Violet must not compete with "Conte seu problema".
4. **Small surfaces**: text, a thin stroke/line, a dot, a small badge, one chart series, an underline. No big fills, no backgrounds, no gradients, no shadows/glows.
5. **Not on small repeated icons** (person disliked it on the problem-chip alert icons: they were reverted). Repetition kills the effect.
6. **Not mixed with lime in the same element.** If an element is lime today and is the key highlight, switch it to violet only when it is not an action.
7. Contrast: text in violet must meet 4.5:1 (light `#6a45f0` on paper ≈ 5:1, `#a48dff` on graphite ≈ 7:1); never violet text on lime or on moss fills.
8. Works in light and dark, reduced motion irrelevant (static colour).

Already decided: hero badge tag "ABERTO" (live status, keep), problemas H2 "ou atrapalhando?" (keep), processo "+212%" + "Search Console" label (keep the number; reconsider the label against rule 1). Problem-chip alert icons → reverted to the old `bg-mist-2 text-graphite`.

## 2026-12-28 — the person asked for more violet
- Comparison table (svc-escolha): the Carmassi Studio row's check/partial marks are violet (`--pop`); other rows stay lime. Overrides rule 5 for this row only (it is one row = one idea: "this is us").
- svc-entenda videos: each video is its own stage, so each gets **one violet moment** (the key thing to notice in that video), not one per page. Rules 3, 4 (no big fills), 6 and 7 still apply inside the videos.
