# Images (base agent, 2026-12-21)

No stock photos: no section of the blueprint needs one, so Unsplash was not called.

Image sources the sections use instead:
- Case covers (real, from the portfolio): `src/assets/cases/*.webp` (refugio, sabor-com-arte, jean, mapa, qf, higgx, forno-boemio, serra-muda, prisma). Referenced by the `cases` collection `cover` field; render with `<Picture>`/`<Image>` from `astro:assets`.
- Drawn covers (Linear Now style, SVG): services = `src/components/site/ServiceCover.tsx` (done); blog posts = `src/assets/blog/<translationKey>.svg` (to be drawn by the blog agent; the folder does not exist yet).
- Hero backdrop: video generated from a Paper Shaders mesh gradient (hero agent).
- About video: copy from `D:\vs-programs\carmassi\portifolio\public\videos\about\profissional-{pt,en,es}.{mp4,jpg}` (sobre-historia agent).
- Case screens (case-telas): captured from the live sites into `src/assets/cases/<slug>/` (case-telas agent).
- Author photo (post-corpo): draft — confirm with the client; use a marked placeholder until then.
