# Brand
Carmassi Studio. Chosen 2026-12-21: option 5 "Lima sobre grafite" (growth). Preview: `.ylp/palettes-mock.html`.

## Palette
Source: https://colorhunt.co/palette/0a0c091b1f1a2d3f0e8cb31d

| Role | Light | Dark | Contrast |
| --- | --- | --- | --- |
| background | #F6F8F1 | #0A0C09 | — |
| foreground | #0A0C09 | #F1F5EA | 18.3:1 / 17.8:1 |
| card / surface | #FFFFFF | #1B1F1A | — |
| primary | #4E6A0B | #8CB31D | — |
| primary-foreground | #FFFFFF | #0A0C09 | 6.2:1 / 8.0:1 |
| accent (text, highlights) | #4E6A0B | #8CB31D | 6.2:1 on #FFF / 8.0:1 on bg |
| muted-foreground | #5A6355 | #A3AD9C | 5.9:1 / 8.4:1 |
| deep green (blobs, muted surfaces) | #DFE8C4 / #B9D36A | #2D3F0E | decorative only |
| border | #FFFFFFD0 on glass, #0A0C0914 on solid | #FFFFFF1C | — |
| glass fill | #FFFFFF80 | #1B1F1A73 | backdrop blur 22px, saturate 170% |

Rule: the bright lime #8CB31D is never text on light backgrounds (fails contrast); use #4E6A0B there.

Extra tokens (approved with the brand book 2026-12-21): destructive #B42318 light / #F97066 dark; secondary / muted / accent surfaces #DFE8C4 light / #2D3F0E dark. Full shadcn `:root` / `.dark` CSS is in the "Tokens" section of `.ylp/brand-book.html`.

Brand book approved: 2026-12-21. Step 5 (apply to project) runs in `ylp-build`'s base agent: the project is not scaffolded yet — it pastes the brand-book tokens into the shadcn theme, copies `.ylp/logo/final/*` to `public/logo/` and `.ylp/logo/favicon/*` to `public/`, and puts `snippet.html` in the root layout `<head>`.

## Typography
- Headings: Bricolage Grotesque, weight 800 (500 for subheads), letter-spacing -0.03em — Google Fonts / Fontsource, OFL
- Body: Inter, 400 / 500 / 600 — Google Fonts / Fontsource, OFL

## Logo
Chosen 2026-12-21: concept 1 "Monograma C crescente" — thick C ring whose top runs flat then breaks upward at 45° (growth-chart knee, no arrowhead); both terminals end on one shared vertical cut. Comparison: `.ylp/logos.html`; other concepts kept in `.ylp/logo/2..5/` for reference.
- Master mark: `.ylp/logo/1/mark.svg`
- Horizontal lockup: `.ylp/logo/1/lockup.svg`
- Test sheet: `.ylp/logo/1/test-sheet.html`
- Final variants (`.ylp/logo/final/`, sheet `index.html`): mark.svg, mark-lime.svg, mark-light.svg, mark-darklime.svg, mark-small.svg + mark-small-lime.svg (16–32 px cut), lockup-light.svg, lockup-dark.svg, lockup-mono-black.svg, lockup-mono-white.svg, lockup-stacked-light.svg, lockup-stacked-dark.svg, favicon-master.svg/.png
- Favicon set (RealFaviconGenerator, `.ylp/logo/favicon/`): favicon.ico, favicon.svg, favicon-96x96.png, apple-touch-icon.png, web-app-manifest-192/512.png, site.webmanifest (theme/bg #0a0c09), `snippet.html` for `<head>`
- Usage: light bg → lockup-light (graphite); dark bg → lockup-dark (lime mark + #F1F5EA); below 32 px → mark-small.

## Voice
- Direct, practical, confident, warm, no jargon.
- Use: problema, resultado, clientes, rápido, aparecer no Google, reservas, orçamento.
- Avoid: "soluções inovadoras", "sinergia", buzzwords, promises without numbers, tech jargon without explanation.
