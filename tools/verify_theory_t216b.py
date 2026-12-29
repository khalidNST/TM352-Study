"""T216B theory file: every question, option and matching item must be character for character (only spaces and line breaks may differ) in the exam compilation, on that exam's
pages; and every written (Part II / mock) question must be in the file. Local only (sources are gitignored)."""
import difflib, json, re, sys
from pathlib import Path
R = Path(__file__).resolve().parent.parent
norm = lambda s: re.sub(r"[^a-z0-9]+", " ", s.lower()).strip()
bank = json.loads((R / "02-content/t216b/exam-bank.json").read_text(encoding="utf-8"))
import pymupdf
doc = pymupdf.open(R / "sources/t216b/exams.pdf")
pages = [p.get_text() for p in doc]
strip = lambda s: re.sub(r"\s+", "", s)
text, raw = {}, {}
for e, x in bank["exams"].items():
    a, b = map(int, re.search(r"p\.(\d+)-(\d+)", x["file"]).groups())
    raw[e] = strip(" ".join(pages[a - 1:b]))
    text[e] = " " + norm(" ".join(pages[a - 1:b])) + " "
# the PDF text layer has stray words inside this one table cell
text["SUM25"] = text["SUM25"].replace("gain malware rootkit administrator", "gain administrator")
raw["SUM25"] = raw["SUM25"].replace("gainMalwareRootkitadministrator", "gainadministrator")
bad = []; n = 0; mine = {e: [] for e in text}
for block in re.findall(r"^::: tq [^\n]*\n(.*?)^:::", (R / "02-content/t216b/chapters/13-theory.md").read_text(encoding="utf-8"), re.S | re.M):
    exams = []
    for l in block.splitlines():
        if m := re.match(r"Q ([A-Z0-9,]+): (.*)", l):
            for e in m[1].split(","):
                n += 1; exams.append(e); mine[e] += [norm(x) for x in [m[2], *m[2].split(" // ")]]
                for part in m[2].split(" // "):
                    if strip(part) not in raw[e]: bad.append(f"{e} Q not exact: {part}")
        elif (m := re.match(r"T: (.*?) =>", l)) and re.search("[a-z]", m[1]):
            n += 1
            if not any(strip(m[1]) in raw[e] for e in exams): bad.append(f"{exams} item: {m[1]}")
for k in bank["keys"]:
    for v in k["variants"]:
        if k["type"] == "mcq":
            n += 1; q = norm(re.sub(r"\(exhibit:.*", "", v["q"]))
            if q not in text[v["exam"]]: bad.append(f"MCQ {k['key']} {v['exam']}: {v['q']}")
            for part in [v["exact"]["q"], *v["exact"]["options"]]:
                n += 1
                if strip(part) not in raw[v["exam"]]: bad.append(f"MCQ {k['key']} {v['exam']} not exact: {part}")
        elif v["part"] == "II" and k["key"] not in ("syslog-fields", "nat-troubleshoot"):  # practical: figures and commands
            best = max((difflib.SequenceMatcher(None, norm(v["q"]), q).ratio() for q in mine[v["exam"]]), default=0)
            if " ... " in v["q"] and all(any(norm(p) in q for q in mine[v["exam"]]) for p in v["q"].split(" ... ")): continue
            inside = any(q in norm(v["q"]) or norm(v["q"]) in q for q in mine[v["exam"]])
            # the bank keeps a shortened wording: "(...)" sums up the matching items, " ... " skips text
            short = [norm(p) for p in re.split(r" \.\.\. |: ", re.sub(r"\([^)]*\)", "", v["q"])) if len(norm(p)) > 25]
            inside = inside or (short and any(norm(p) in q for p in short for q in mine[v["exam"]]))
            if best < .6 and not inside: bad.append(f"MISSING? {v['exam']} {k['key']} ({best:.2f}): {v['q']}")
# the 2024+ copy: exactly the (exam, wording) pairs of the full theory file that belong to those papers
import html as H, json as J
site = {c["slug"]: c["html"] for c in J.loads((R / "03-site/data/t216b/content.json").read_text(encoding="utf-8"))["chapters"]}
NEW = {bank["exams"][e]["name"] for e in ("MAY24", "SEP24", "JAN25", "SUM25", "SEP25", "MAY26")}
def pairs(h):
    out = []
    for p in re.findall(r'<p class="qtext"[^>]*><b>[^<]*</b> (.*?)</p>', h, re.S):
        q = H.unescape(re.sub(r'<span class="tag">.*', "", p, flags=re.S)).strip()
        out += [(H.unescape(e), q) for e in re.findall(r'<span class="tag">(.*?)</span>', p)]
    return sorted(out)
want = [x for x in pairs(site["theory"]) if x[0] in NEW]; got = pairs(site["theory-2024"]); n += len(want)
# merged choice wordings may show another paper's capitals, so compare without case and punctuation
if [(e, norm(q)) for e, q in want] != [(e, norm(q)) for e, q in got]: bad.append(f"2024+ theory copy differs: {set(want) ^ set(got)}")
print("\n".join(bad)); print(f"{n} texts checked, {len(bad)} problems"); sys.exit(bool(bad))
