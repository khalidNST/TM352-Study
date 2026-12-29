"""Copy every Part 1 question and its options character for character from the exam PDF into exam-bank.json ("exact" on each variant).
Only line breaks and repeated spaces are changed. Local only (sources are gitignored)."""
import json, re, sys
from pathlib import Path
import pymupdf
R = Path(__file__).resolve().parent.parent
P = R / "02-content/t216b/exam-bank.json"
raw = P.read_bytes().decode("utf-8"); nl = "\r\n" if "\r\n" in raw else "\n"; bank = json.loads(raw)
doc = pymupdf.open(R / "sources/t216b/exams.pdf")
norm = lambda s: re.sub(r"[^a-z0-9]+", " ", s.lower()).strip()
sq = lambda s: re.sub(r"\s+", " ", s).strip()
bad = 0
for e, x in bank["exams"].items():
    a, b = map(int, re.search(r"p\.(\d+)-(\d+)", x["file"]).groups())
    t = "\n".join(p.get_text() for p in list(doc)[a - 1:b])
    m = re.search(r"Part 1\b(.*?)Part 2\b", t, re.S)
    if not m: continue
    qs, cur = [], None
    for l in m[1].splitlines()[1:]:
        if re.match(r"\s*Total: \d+ Marks", l) or not l.strip(): continue
        if o := re.match(r"\s*([A-Fa-f])[.)]\s+(.*)", l): cur = {"o": o[2]}; qs[-1]["opts"].append(cur)
        elif q := re.match(r"\s*\d+[.)]\s+(.*)", l): cur = {"o": q[1]}; qs.append({"q": cur, "opts": []})
        elif cur: cur["o"] += " " + l
    got = [{"q": sq(q["q"]["o"]), "options": [sq(o["o"]) for o in q["opts"]]} for q in qs]
    vs = [(k, v) for k in bank["keys"] for v in k["variants"] if v["exam"] == e and k["type"] == "mcq"]
    print(e, len(got), len(vs), end="; ")
    for k, v in vs:
        want = norm(re.split(r" \(exhibit:| a\. ", v["q"])[0])
        hit = [g for g in got if norm(g["q"]) == want]
        if len(hit) != 1: bad += 1; print("\nNO MATCH", e, k["key"], v["q"]); continue
        v["exact"] = hit[0]
        ans = [i for i, o in enumerate(hit[0]["options"]) if norm(o) == norm(str(v["a"]))]
        if not ans and k["key"] == "mcq-nat-two": ans = [1, 3]
        if not ans: bad += 1; print("\nNO ANSWER", e, k["key"], v["a"], hit[0]["options"])
        v["exact"]["ok"] = ans
print("\nproblems:", bad)
if not bad: P.write_bytes(json.dumps(bank, ensure_ascii=False, indent=1).replace("\n", nl).encode("utf-8") + (nl.encode() if raw.endswith("\n") else b""))
sys.exit(bool(bad))
