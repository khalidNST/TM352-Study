# TM352 Final Review

A dark, bilingual (Arabic + English) study site for TM352 (Web, Mobile and Cloud Technologies). Topics are ordered by how often they appear in past finals; the practical chapter is always last.

| Folder | What it is |
|---|---|
| `01-design/DESIGN.md` | Design tokens, components, contrast ratios |
| `02-content/` | `exam-bank.json` (every past question → canonical key → master answer), `chapters/*.md`, `glossary.json`, `cues.json` (exam cues), `METHOD.md`; generated `CONTENT.md`, `FREQUENCY.md` and `CUES.md` |
| `03-site/` | The deployable static site (vanilla HTML/CSS/JS, self-hosted fonts) |
| `tools/` | `build.mjs` (content → `03-site/data/*.json`, `CUES.md`), `frequency.mjs` (→ `FREQUENCY.md`), `verify_cues.py` (checks every cue against the local sources), `verify_r2.py` (Playwright checks) |
| `verify/screenshots/` | Checks at 390×844, 820×1180, 1440×900 |
| `sources/` | Course PDFs (**gitignored, never committed**) |

## Rebuild

No npm install needed: the scripts have zero dependencies.

```powershell
node tools/frequency.mjs
node tools/build.mjs
```

(Deno also works: `deno run --allow-read --allow-write tools/build.mjs`.) The build exits with an error if any past exam question is missing from the site, if the chapter order no longer matches the frequency counts, or if watermark text leaks into the output.

## Edit content

- Text: edit `02-content/chapters/NN-slug.md`. Headings look like `## عنوان · English {#d-aws old="s4-3" src="file:page" keys="key1,key2"}`. Numbers are added by the build. `keys` drive the «تكرر ×N» badge (non-choice questions only), and `old` keeps revision-1 links working.
- Blocks: `::: terms` (English, `- {#t-id} **Term**: definition`), Arabic paragraphs with `[[t-id|label]]` references, `::: ex`, `::: trick` / `::: fix` (`Q:` and `A:` lines, then Arabic), `::: q <bank-key>` (frequent question), `::: essay <source> @<section> | <question>`, `:::: reveal <button text>`.
- Questions live in `02-content/exam-bank.json`. Each key needs `explainedAt`. Choice questions show up automatically in «قسم الخيارات».
- Exam cues: edit `02-content/cues.json` (`cue` = the exact exam phrase, `trig` = words to underline, `expect`, `why` in Arabic with `[[ref]]`, `type`, `exams`, `at` = explaining section). Then run `python tools/verify_cues.py --write`: it fails if a phrase is not in the sources and fills `src`. Cues show up in their section automatically; `::: cues` places them elsewhere in the section, `::: cueindex` draws the index, `::: say` is one annotated exam sentence (`Q:` sentence, `A:` what it produces, then Arabic).
- Checks: `python tools/verify_r2.py` (Playwright with the local Chrome; needs the site served on 127.0.0.1:8352) writes screenshots to `verify/r2/`.

## Preview locally

```powershell
python -m http.server 8352 -d 03-site
```

Then open http://127.0.0.1:8352. (It must be served over http, because the page loads its data with `fetch`.)

## Deploy (GitHub Pages)

1. Create a repository and push this folder (`sources/` stays out because of `.gitignore`).
2. In the repository: Settings → Pages → Source = **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/pages.yml`, which rebuilds and publishes `03-site/`.

Only our own summaries go online. The original course files are never published.
