"""Checks every T216B exam cue against the local exam compilation and fills `src` (file:page).

Reads 02-content/t216b/cues.json and sources/t216b/txt/exams.txt (gitignored, local only).
A cue (and each variant) must be found word for word (case and spacing ignored). Run with --write to save src.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CUES = ROOT / "02-content" / "t216b" / "cues.json"
TXT = ROOT / "sources" / "t216b" / "txt" / "exams.txt"

def norm(s):
    return re.sub(r"\s+", " ", s.replace("\u2019", "'").replace("\u201c", '"').replace("\u201d", '"')).strip().lower()

pages = {}
cur = None
for line in TXT.read_text(encoding="utf-8").splitlines():
    m = re.match(r"=== PAGE (\d+) ===", line)
    if m: cur = int(m.group(1)); pages[cur] = []; continue
    if cur: pages[cur].append(line)
ptxt = {n: norm(" ".join(v)) for n, v in pages.items()}

data = json.loads(CUES.read_text(encoding="utf-8"))
bad = 0
for c in data["cues"]:
    found = []
    for phrase in [c["cue"], *c.get("variants", [])]:
        hits = [n for n, t in ptxt.items() if norm(phrase) in t]
        if not hits:
            print(f"NOT FOUND [{c['id']}]: {phrase}"); bad += 1
        found += hits
    c["src"] = [f"exams.pdf:p{n}" for n in sorted(set(found))]
if "--write" in sys.argv:
    CUES.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
print("all cues come from real exam lines" if not bad else f"{bad} phrases not found")
sys.exit(1 if bad else 0)
