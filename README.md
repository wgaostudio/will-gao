# Will Gao

An Astro static site for [willhgao.com](https://willhgao.com). The homepage is a reverse-chronological timeline followed by research and teaching. Writing contains six pieces, including two synopses in progress. Notes contains seven mathematical articles.

## Local development

Use Node 22 with npm. Run `npm ci`, then `npm run dev`. Run `npm run build` to generate `dist/`.

## Editing

- Edit the introduction, timeline, research, and teaching in `src/pages/index.astro`.
- Edit navigation, social links, and metadata in `src/layouts/Layout.astro`.
- Update `src/pages/writing.astro`, the relevant file in `src/pages/writing/`, and `src/pages/sitemap.xml.ts` when adding a piece.
- Replace `public/cv.pdf` to update the CV. The avatar uses `public/will.webp`.
- Project clips and posters live under `public/projects/`. The demo component uses matching names for the MP4 and poster. Sectional uses the separate `public/sectional.webp` poster.
- Site typography and layout live in `public/timeline.css`. The mathematical articles also load `src/styles.css` for equations, statements, and proofs. Urbanist and Newsreader are bundled with their licenses.
- Update note metadata in `src/data/notes.json` and the bodies in `src/content/*.html`. The template is `src/pages/notes/[slug].astro`.

## Note imports

The original source exports are separate from this checkout. With the source files restored to `sources/`, the reinforcement-learning note is imported from its LaTeX source with `scripts/import-latex-note.py`, then rendered with `scripts/render-note-math.mjs`. To re-import the original six HTML notes after editing those originals, run, in order:

1. `python scripts/import-notes.py`
2. `node scripts/prepare-math.mjs`
3. `python scripts/normalize-notes.py`
4. `python scripts/typeset-martingale-additions.py`
5. `node scripts/render-martingale-additions.mjs`
6. `python scripts/unify-statements.py`
7. `npm run build`

Re-importing overwrites the processed note bodies and generated contents indexes. Edit either originals and re-import, or processed content directly; do not mix the two approaches without reconciling changes. The HTML importer preserves existing editorial titles and descriptions in `src/data/notes.json`.

Math remains pre-rendered. Gradient descent includes build-time MathJax SVG and assistive MathML. Existing MathML is retained in the other source exports. Its native math layout must never be overridden with CSS `display: block`; overflow is handled by surrounding containers. The martingale source’s 83 plain-HTML expressions are transcribed and typeset with MathJax using `src/data/martingale-typesetting.json`. The PCA source supplied only SVG; its original vectors are preserved and given structured equation labels derived from MathJax's node tree. Original TeX would allow a stronger semantic MathML version of this note. Mathematical claims have not been independently audited.

## Deployment

The Pages workflow builds and deploys on pushes to `main` or manual dispatch. Feature branches do not deploy automatically. Keep `public/CNAME` and the site origin in `astro.config.mjs` aligned. The workflow provides `BASE_PATH`, and internal links use `withBase`.
