# DESIGN.md — TM352 Final Review (revision 2)

Dark only. Bilingual: **English first** (terms, answers, questions), then **Arabic** explanation (RTL). References: `refs/portfolio-tabs.png` (folder tabs, asterisk, Port*folio* title), `refs/palette.png`, `refs/netacad-*.jpg`.

## 1. Tokens

| Token | Value | Use |
|---|---|---|
| `--bg` | `#1A0F23` | page background |
| `--violet` | `#261732` | surfaces, text on sage/linen |
| `--surface-2` | `#33223F` | panels, reference chips, quiz options |
| `--line` | `#4A3858` | 1px rules and borders |
| `--linen` | `#E7E0D6` | main text, linen tabs, English terms inside Arabic |
| `--muted` | `#B4AAB8` | secondary text |
| `--sage` | `#AEA989` | accent: links, rail current line, terms rule, labels, floating button |
| `--ok` / `--bad` | `#A9C79A` / `#E0A3A6` | quiz correct / wrong; `--bad` also the «تريك» label + rule |
| `--gold` | `#E3CD86` | «تصحيح» label + rule, current find match |
| `--pulse` | `#58504E` | Arabic→English reference highlight (2 s) |
| `--hl` | `#382E37` | light hover highlight, find matches, jump flash |

### WCAG contrast (WCAG 2.x formula)

| Text \ Background | `--bg` | `--violet` | `--surface-2` |
|---|---|---|---|
| `--linen` | 14.11 | 12.81 | 11.12 |
| `--sage` | 7.77 | 7.06 | 6.13 |
| `--muted` | 8.26 | 7.50 | 6.51 |
| `--ok` | 9.96 | 9.05 | 7.86 |
| `--bad` («تريك») | 8.76 | 7.96 | 6.91 |
| `--gold` («تصحيح») | 11.74 | | |

| New pairs (revision 2) | Ratio |
|---|---|
| `--linen` on `--pulse` (reference highlight) | 6.00 |
| `--linen` on `--hl` (hover highlight) | 9.93 |
| `--violet` on `--sage` (floating button, «الملفات» button) | 7.06 |
| `--violet` on `--gold` (current find match) | 10.67 |

`--sage` text on `--pulse` would be only 3.31, so a pulsing term switches all its text to linen. All used pairs pass **AA**.

## 2. Typography

- Arabic: **IBM Plex Sans Arabic** 400/600, 17px, **line-height 1.9**.
- English/UI: **Inter** 300/400/**500**/600 + italic. **English inside Arabic** (`bdi.en`): Inter 500, full linen, 0.94em, `unicode-bidi: isolate`, `dir="ltr"`.
- Code: **JetBrains Mono**.
- Chapter titles: Inter Light with the English keyword half in italic (`Web *Security*`), Arabic title under it.

## 3. Bidi rules (enforced by `tools/build.mjs`)

1. Every block gets an explicit direction: Arabic → `dir="rtl"`, English → `dir="ltr" lang="en"`. `dir="auto"` is never used.
2. Inside Arabic blocks, every Latin run (letters, digits, `@FormParam`, `readObject()`, `SaaS / PaaS / IaaS`, `Port 53`, `3-1`…) is wrapped in `<bdi class="en" dir="ltr">`. Text nodes only: never inside `code`, reference chips or existing `bdi`. Unbalanced brackets and final punctuation are left outside the isolate.
3. «الـ» + English term render joined: `الـ<bdi>Hypervisor</bdi>`.

## 4. Components

1. **Home = folder index.** Cover (asterisk, caps block, "TM352 *Review*") and stacked, staggered folder tabs (linen / sage), each with a «تكرر ×N» badge (non-choice count). The practical tab is last, dashed and marked «العملي».
2. **Header.** A **«الملفات»** button (folder icon, sage) back to the folders index on desktop and iPad. Also «بحث في الصفحة» (reader only), «بحث», «المصطلحات». On phone, «الملفات» and «بحث» move to the floating button.
3. **Continuous reader.** All files are rendered as **one document** in order. Each file starts with its folder-tab header. An IntersectionObserver on the middle band of the viewport picks the current file. When it changes in either direction: `history.replaceState` to `#/f/<slug>`, rail rebuild, progress save. **No toast** (the «وصلت/رجعت للملف» messages were removed on request). Nothing is prepended, so the page never jumps (tested).
4. **Rail (desktop + iPad, the only navigation there).** Thin lines on the inline-end edge: the previous file, the current file, its sections, and the next file. Hover (or tap on iPad, or focus) expands a panel with «الملف السابق: …», sections, «الملف التالي: …». Keyboard: Tab to the rail, ↑/↓ move, Enter opens, Esc closes. **No edge arrows.**
5. **Floating button (every screen size).** A 58px sage circle with the 6-petal asterisk (50px on phone). It opens a bottom sheet on phone or a popover on iPad: الملفات · السابق · التالي · بحث + «الفهرس» (all files + the current file's sections). It replaces the revision-1 bottom bar.
6. **Concept format, no boxes.** A **Terms** list (English, LTR, thin sage rule on its left, each term with an anchor `t-*`), then Arabic-only paragraphs.
7. **Arabic→English reference chip** (`[[t-id|label]]`): surface-2 background with a dashed sage underline. Click: scroll the English term into view if needed and pulse it 2 s. Hover: light highlight, no scroll.
8. **Notes, inline (no cards).** A thin rule on the inline-start side plus a small label: «تريك» (rose), «تصحيح» (gold), «سؤال متكرر ×N» (sage). Inside: **Q.** question (English) → **A.** answer (English) → Arabic explanation. Frequent questions also have «جا بصيغ ثانية» (details) and an «انشرح في» chip when explained elsewhere.
9. **End of every file.** «اختبر نفسك: أسئلة مقالية» (reveal: English answer → Arabic → chip), then **«قسم الخيارات»** (T/F + MCQ only, grouped in section order). Option rows keep their outline. After Submit: correct/wrong, answer, English master, Arabic reason, «انشرح في: N.M English title ←».
10. **«انشرح في» chip → «ارجع للسؤال».** The chip scrolls to the explaining section and flashes it. A floating «ارجع للسؤال» pill brings you back.
11. Search overlay, find bar, glossary, toasts: as in revision 1. Search results now show a small type tag (مصطلح / سؤال متكرر / خيارات / مقالي / تريك / تصحيح).

## 5. Responsive

- **≥1024px:** rail + 760px reading column + floating button (popover menu).
- **768–1023px (iPad):** rail (tap to expand) **and** floating button (popover).
- **<768px (phone):** floating button with bottom sheet, no rail, no bottom bar. English section subtitles on their own line. Tap targets ≥44px. No horizontal page scroll.

## 6. Rules

- No watermark or source-author text anywhere (the build fails otherwise).
- Code and English blocks are always LTR. Motion ≤ 200ms except the 2s reference pulse. `prefers-reduced-motion` turns animations into static highlights.

## 7. Final bank (file 8, after the practical)

- Tab marked «تدريب» (dotted outline). It holds every past **True/False and MCQ** question, grouped **by exam paper** (8 papers, 80 questions; papers with identical questions are shown once with «نفس الأسئلة بالضبط جت في …»). Same choice cards as «قسم الخيارات». When a paper's own answer key is wrong, the card shows the corrected answer with a «تصحيح» line.
- Then **key theory questions** in exam form (10 from past exams, 18 from the review). The reveal shows a **short English bullet answer** (easy to write for full marks), an optional Arabic tip and the «انشرح في» chip.
- Bank choice cards are not indexed for search (they duplicate «قسم الخيارات»); the theory questions are.

## 8. Exam cues (إشارة سؤال)

- Source of truth: `02-content/cues.json`. Every cue is an exact phrase from a past exam line; `tools/verify_cues.py` finds it in the local sources and stores `src` (`file:page`), shown as `data-src` on the cue. `02-content/CUES.md` is generated from it, sorted by count. Choice questions count here, but still not toward chapter frequency.
- **In the explanation:** each cue sits inside its `explainedAt` section, after the explanation (or where a `::: cues` marker puts it). Same inline note as the trick/correction notes: a 2px sage rule on the start side, no box. Top line: label «إشارة سؤال», the count as a sage pill (tap/click opens the list of exams, like «تكرر ×N»), then the cue type in muted text.
- Then two English lines (`dir="ltr"`) on a two-column grid (one column under 600px): **If the question says** with the exact exam phrase in italic quotes, its trigger words underlined in sage (2px, offset 4px, upright); **Expected** with the exam-ready answer. Then one Arabic line with `[[ref]]` chips, and «جا بصيغ ثانية» for other wordings.
- **«كيف تنبني أسئلة الفاينل»** opens the practical file (7.1) and is linked from the home page under the cover text (sage underline link with a one-line subtitle). It has the Part III skeleton (`::: say` notes: the exam sentence in quotes, `→` the code or answer it produces, then Arabic; dashed sage rule), the decision rules (English terms first, Arabic after, small code examples), and the **cue index**.
- **Cue index:** grouped by type (كود، زاوية Task 4، شكل السؤال، تعريف، صح/خطأ), sorted by count. Each row is a link: `×N`, the phrase (italic), the expected answer (muted), and the section number + title (sage). A filter field at the top hides rows that don't contain every typed word.
- **Search:** cues are indexed. Matching cues come first under «إشارات السؤال» (exact phrase first, then the shortest cue), then the explanations by file.

## 9. Diagrams (رسم)

- Source of truth: `02-content/figures.mjs` (parts with ids, steps, marker checklist, minimum version, Arabic walk-through). `tools/fig-svg.mjs` draws each one as an **original inline SVG** (no scans; course crops for checking stay in `sources/_figures/`, gitignored). `02-content/DIAGRAMS.md` is generated.
- **Where:** at every `::: q` of the figure's keys (label «سؤال رسم»: Q → figure + English caption → English answer → Arabic points → «الرسم جزء جزء»), at `::: fig <id>` in the explanation section, and in review essays / bank questions with `fig=<id>`. The build fails if a figure is missing at its explanation or its questions, or if a past question says draw/diagram/figure and has no figure.
- **Style:** `--violet` stage, 1px `--line` border, rounded boxes, `--linen` lines and labels (Inter 12–13.5), `--sage` for the active parts (`.hot`) and highlights, `--muted` for zone labels. Line kinds: management solid linen, VM traffic dashed sage, internet dotted gold. Box tones (app/os/hw) are dark tints, so text stays linen.
- **References:** `[[@part|label]]` in Arabic → tap pulses the part (sage, 2 s); hover highlights lightly. Tapping a part pulses its English answer line (lines get `data-parts` by matching the part's label or `m` words), or the Arabic refs at the explanation copy.
- **«ارسمها خطوة خطوة»:** prev/next; each step reveals its parts (cumulative), current parts in sage, one Arabic line. Last step: the marker's checklist and «الحد الأدنى» with a button that shows only the minimum parts.
- **Full screen:** tap the figure (not a part) or ⤢. Pinch-zoom/pan on touch, wheel-zoom/drag on desktop, double-click or ⟲ resets, Esc or ✕ closes. Figures fit the column (max 560px); no horizontal page scroll (checked at 390/820/1440).
- **Task 2 HTML preview:** every ```html block with a `<form>` gets a live render in a sandboxed `<iframe srcdoc>` (no scripts, no form submission) under a plain browser bar.
- **Search:** caption, labels, part names, alt text and walk-through are indexed (type «رسم»).

| Figure pairs (WCAG 2.x) | Ratio |
|---|---|
| `--linen` on `--violet` / box tones (#3E2A3A, #40243F, #28302C, #2C3328, #2A2036, #3A2A47) | 12.81 / 9.95–11.8 |
| `--muted` labels on `--violet` / tones | 7.50 / 5.82–6.93 |
| `--sage` lines on `--violet` / tones | 7.06 / 5.48–6.53 |
| `--gold` internet line on `--violet` | 10.67 |
