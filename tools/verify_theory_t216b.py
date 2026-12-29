"""T216B theory file: every question, given text and matching item must be word for word in the exam compilation, on that exam's
pages; and every written (Part II / mock) question must be in the file. Local only (sources are gitignored)."""
import difflib, json, re, sys
from pathlib import Path
R = Path(__file__).resolve().parent.parent
norm = lambda s: re.sub(r"[^a-z0-9]+", " ", s.lower()).strip()
bank = json.loads((R / "02-content/t216b/exam-bank.json").read_text(encoding="utf-8"))
import pymupdf
doc = pymupdf.open(R / "sources/t216b/exams.pdf")
pages = [p.get_text() for p in doc]
text = {}
for e, x in bank["exams"].items():
    a, b = map(int, re.search(r"p\.(\d+)-(\d+)", x["file"]).groups())
    text[e] = " " + norm(" ".join(pages[a - 1:b])) + " "
# the PDF text layer has stray words inside this one table cell
text["SUM25"] = text["SUM25"].replace("gain malware rootkit administrator", "gain administrator")
bad = []; n = 0; mine = {e: [] for e in text}
for block in re.findall(r"^::: tq [^\n]*\n(.*?)^:::", (R / "02-content/t216b/chapters/12-theory.md").read_text(encoding="utf-8"), re.S | re.M):
    exams = []
    for l in block.splitlines():
        if m := re.match(r"Q ([A-Z0-9,]+): (.*)", l):
            for e in m[1].split(","):
                n += 1; exams.append(e); mine[e].append(norm(m[2]))
                if f" {norm(m[2])} " not in text[e]: bad.append(f"{e} Q not word for word: {m[2]}")
        elif (m := re.match(r"T: (.*?) =>", l)) and re.search("[a-z]", m[1]):
            n += 1
            if not any(f" {norm(m[1])} " in text[e] for e in exams): bad.append(f"{exams} item: {m[1]}")
        elif m := re.match(r"N: (.*)", l):
            for part in re.split(r" · | — ", m[1]):
                n += 1
                if not any(f" {norm(part)} " in text[e] for e in exams): bad.append(f"{exams} note: {part}")
for k in bank["keys"]:
    for v in k["variants"]:
        if k["type"] == "mcq":
            n += 1; q = norm(re.sub(r"\(exhibit:.*", "", v["q"]))
            if q not in text[v["exam"]]: bad.append(f"MCQ {k['key']} {v['exam']}: {v['q']}")
        elif v["part"] == "II" and k["key"] not in ("syslog-fields", "nat-troubleshoot"):  # practical: figures and commands
            best = max((difflib.SequenceMatcher(None, norm(v["q"]), q).ratio() for q in mine[v["exam"]]), default=0)
            if " ... " in v["q"] and all(any(norm(p) in q for q in mine[v["exam"]]) for p in v["q"].split(" ... ")): continue
            inside = any(q in norm(v["q"]) or norm(v["q"]) in q for q in mine[v["exam"]])
            if best < .6 and not inside: bad.append(f"MISSING? {v['exam']} {k['key']} ({best:.2f}): {v['q']}")
print("\n".join(bad)); print(f"{n} texts checked, {len(bad)} problems"); sys.exit(bool(bad))
