# DESIGN.md — TM352 Final Review

Dark only. Bilingual (Arabic RTL body, English definitions and code). References: `refs/portfolio-tabs.png` (folder tabs, asterisk, Port*folio* title), `refs/palette.png`, `refs/netacad-*.jpg` (reading + quiz layout).

## 1. Tokens

| Token | Value | Use |
|---|---|---|
| `--bg` | `#1A0F23` | page background (deeper Midnight Violet) |
| `--violet` | `#261732` | main surface, tab label text |
| `--surface-2` | `#33223F` | cards, quiz options, code blocks |
| `--line` | `#4A3858` | 1px borders |
| `--linen` | `#E7E0D6` | main text, linen folder tabs |
| `--muted` | `#B4AAB8` | secondary text |
| `--sage` | `#AEA989` | accent: links, example lines, active rail line, sage tabs, badges |
| `--ok` | `#A9C79A` | correct answer (sage-green) |
| `--bad` | `#E0A3A6` | wrong answer (dusty rose) |
| `--radius` | `14px` (tabs `18px 18px 0 0`) | |
| `--read` | `760px` | reading column max width |

### WCAG contrast (computed with the WCAG 2.x formula, `tools`-free script)

| Text \ Background | `--bg` | `--violet` | `--surface-2` |
|---|---|---|---|
| `--linen` | 14.11 | 12.81 | 11.12 |
| `--sage` | 7.77 | 7.06 | 6.13 |
| `--muted` | 8.26 | 7.50 | 6.51 |
| `--ok` | 9.96 | 9.05 | 7.86 |
| `--bad` | 8.76 | 7.96 | 6.91 |
| `--violet` on linen tab | 12.81 | | |
| `--violet` on sage tab | 7.06 | | |

All pairs pass **AA** (≥ 4.5) and most pass AAA (≥ 7).

## 2. Typography

- Arabic body: **IBM Plex Sans Arabic** 400/600 (self-hosted woff2), 17px / 1.85.
- English + UI: **Inter** 300/400/600 with true italic (self-hosted).
- Code: **JetBrains Mono** 400.
- Chapter title: Inter Light ~clamp(44px, 9vw, 104px), English keyword half in italic (`Web *Security*`), Arabic title under it in Plex 600.
- Folder labels: 12px, uppercase, letter-spacing .14em, in parentheses: `( 03 · CLOUD )`.

## 3. Components

1. **Cover / folder index** — asterisk logo (6 petals, SVG), right-aligned caps block "TM352 · FINAL REVIEW · 2026", big title "TM352 *Review*". Below: chapters as **stacked, staggered folder tabs**, alternating linen / sage, each overlapping the one above by ~22px; tab top has rounded corners and a "lip" offset (inline-start stagger 0/18/36%…). Tab shows `( NN · LABEL )`, Arabic title, frequency badge. Hover/focus lifts −6px. Practical tab is last and carries "العملي".
2. **Chapter header** — the same tab shape, then the big title.
3. **Side rail** (inline-end edge, desktop) — vertical stack of short horizontal lines: chapter = 28px line, section = 14px; current = sage, 3px. Hover/focus expands a panel listing titles; click jumps. Keyboard: Tab into rail, Enter to open.
4. **Continuous reading** — after a chapter's quiz the next chapter's tab peeks; clicking it, or scrolling into it (IntersectionObserver), loads the next chapter and shows a toast "📂 وصلت الملف N: …". Edge arrows (sage outline) for prev/next.
5. **Progress** — last chapter + section saved in `localStorage` (try/catch). On return: toast "تم استرجاع تقدمك" + "كمّل".
6. **Blocks** — definition box (LTR, English, sage left/inline-start border, label "Exam answer"), example lines (indented, sage text), trap (⚠ فخ) and correction (⚠ تصحيح) callouts, frequency badge (`تكرر ×4`, exam list in a tooltip/popover on hover or tap), code block (LTR, mono, copy button, horizontal scroll), reveal button ("أظهر الحل"/"أظهر الإجابة").
7. **Quiz (NetAcad style)** — "سؤال N", statement, option cards with radio, full-width Submit disabled until chosen. After submit: card turns ok/bad, shows correct answer, Arabic reason, corrected English statement, source tag(s), and "جا بصيغ ثانية" list.
8. **Search** — overlay (full-screen on phone), results grouped by chapter → section with highlighted snippet. **Find bar** (PDF style): highlights all matches in the current chapter, "3 / 17", prev/next, Enter / Shift+Enter, Esc clears.

## 4. Responsive

- **≥1024px**: rail + centered 760px column, edge arrows.
- **768–1023px**: rail → floating button opening a side sheet with the folder list; edge arrows kept.
- **<768px**: full-width tabs with small stagger; bottom bar (prev / folders / search / next); search full screen; tap targets ≥44px; no horizontal page scroll (only code blocks scroll).
- Logical properties everywhere (`margin-inline-start`, `inset-inline-end`, `border-inline-start`) so RTL just works.

## 5. Rules

- Never show watermark text or the source author header.
- Code and English definitions are always `dir="ltr"`.
- Motion ≤ 200ms; respect `prefers-reduced-motion`.
