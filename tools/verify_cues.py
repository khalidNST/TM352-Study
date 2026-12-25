"""tools/verify_cues.py — check that every exam cue comes from a real exam line.

Reads 02-content/cues.json and the local, git-ignored sources (sources/tm352/_extracted/*.txt, sources/tm352/new3/*.txt,
sources/tm352/new4/*.txt).
For every cue and every variant it finds the line in the exam files (quotes, dashes, case and line breaks
are normalised; "…" in a cue matches any short gap). With --write it stores the places as `src`
("file:page") in cues.json, which the build shows as data-src.

    python tools/verify_cues.py            # check only
    python tools/verify_cues.py --write    # check and fill src
Exit code 1 when any cue or variant is not found.
"""
import json, re, sys, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EX = ROOT / "sources" / "tm352" / "_extracted"
NEW = ROOT / "sources" / "tm352" / "new3"
NEW4 = ROOT / "sources" / "tm352" / "new4"
# extracted text -> the name shown on the site (no personal names)
FILES = {
    EX / "Fianl - TM352 - 1.txt": "Fianl_-_TM352_-_1.pdf",
    EX / "Fianl - TM352 - 2.txt": "Fianl_-_TM352_-_2.pdf",
    EX / "Fianl - TM352 - 3.txt": "Fianl_-_TM352_-_3.pdf",
    EX / "Fianl - TM352 - 4.txt": "Fianl_-_TM352_-_4.pdf",
    EX / "Fianl - TM352 - 5.txt": "Fianl_-_TM352_-_5.pdf",
    EX / "TM352 - Final - Questions.txt": "TM352_-_Final_-_Questions.pdf",
    EX / "TM352 - Final - Answers.txt": "TM352_-_Final_-_Answers.pdf",
    "_extracted/TM352-MOCK-24-25 Solved*.txt": "TM352-MOCK-24-25-Solved.pdf",
    "_extracted/TM352-MOCK-25-26 Solved*.txt": "TM352-MOCK-25-26-Solved.pdf",
    EX / "TM352-Mock Exam.txt": "TM352-Mock_Exam.docx",
    "_extracted/True & False*.txt": "True-False-compilation.pdf",
    NEW / "fall23.pdf.txt": "TM352_Final_Fall23_Part1.pdf",
    NEW / "final-mock.docx.txt": "TM352_Final_Mock.docx",
    NEW4 / "TM352_Final_Fall 2025-2026_KSA_AK.docx.txt": "TM352_Final_Fall_2025-2026_KSA_AK.docx",
    NEW4 / "zip" / "3 in 1.pdf.txt": "3_in_1.pdf",
    NEW4 / "part1 TM352 final exams examples.pdf.txt": "part1_final_exams_examples.pdf",
    NEW4 / "part2 TM352 final exams examples.pdf.txt": "part2_final_exams_examples.pdf",
    NEW4 / "part3 TM352 final exams examples.pdf.txt": "part3_final_exams_examples.pdf",
}


def norm(s):
    s = unicodedata.normalize("NFKC", s).lower()
    s = re.sub(r"[‘’`´]", "'", s)
    s = re.sub(r"[“”„]", '"', s)
    s = re.sub(r"[–—−‐]", "-", s)
    s = re.sub(r"\s+", " ", s)
    s = re.sub(r"\s*([\"':\[\]{}(),])\s*", r"\1", s)  # spacing around punctuation varies in PDF text
    return s.strip()


def load():
    docs = []
    for path, name in FILES.items():
        if isinstance(path, str):  # a glob pattern under sources/ (keeps personal names out of this file)
            found = sorted((ROOT / "sources" / "tm352").glob(path))
            if not found: sys.exit(f"missing source: {path}")
            path = found[0]
        raw = path.read_text(encoding="utf-8", errors="replace")
        parts = re.split(r"=+ PAGE (\d+) =+", raw)
        pages = [(None, parts[0])] + [(int(parts[i]), parts[i + 1]) for i in range(1, len(parts) - 1, 2)]
        text, marks = "", []
        for num, body in pages:
            marks.append((len(text), num))
            text += norm(body) + " "
        docs.append((name, text, marks))
    return docs


def find(docs, phrase):
    bits = [re.escape(norm(b)) for b in phrase.split("…") if norm(b)]
    rx = re.compile(r".{0,220}?".join(bits))
    hits = []
    for name, text, marks in docs:
        for m in rx.finditer(text):
            page = None
            for off, num in marks:
                if off <= m.start(): page = num
            hits.append(f"{name}:p{page}" if page else name)
    return list(dict.fromkeys(hits))


def main():
    write = "--write" in sys.argv
    docs = load()
    path = ROOT / "02-content" / "tm352" / "cues.json"
    data = json.loads(path.read_text(encoding="utf-8"))
    bad = []
    for c in data["cues"]:
        src = []
        for ph in [c["cue"], *c.get("variants", [])]:
            h = find(docs, ph)
            if not h: bad.append(f'{c["id"]}: not found: "{ph}"')
            src += h
        for t in c.get("trig", []):
            if norm(t) not in norm(c["cue"]): bad.append(f'{c["id"]}: trigger "{t}" is not inside the cue')
        c["src"] = list(dict.fromkeys(src))
    print(f"{len(data['cues'])} cues checked against {len(docs)} exam files")
    for u in data.get("unconfirmed", []): print(f"  unconfirmed seed (not published): {u['seed']}")
    if bad:
        print("NOT FOUND:\n  " + "\n  ".join(bad)); sys.exit(1)
    if write:
        path.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print("src written to cues.json")
    print("all cues come from real exam lines")


main()
