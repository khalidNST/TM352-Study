"""T216B rule: the course only explains what appears in the exam compilation (sources/t216b/txt/exams.txt).
Fails when a word that exists in the slides but not in the exams shows up in the content. Local only (sources are gitignored).
ALLOW holds everyday words and notation used to explain; a technical term belongs there only if an exam uses it in another form."""
import collections, glob, json, re, sys
from pathlib import Path
R = Path(__file__).resolve().parent.parent
ALLOW = set("""against already basics choice cli come concept config-router copy costly count counted cover enough equal false find finds finer finish finishe
first-come give get gets hidden index itself keyword know less lower lowers moving nat-pool1 nearest neither nor octet off options optional placement practice
priorities priority process-id prompt reverse save say says see sequence several shortcut stops stores tell text true turn turned turns usually wait waiting waits word
writes console administratively 0-7 1-99 100-199 2000-2699 facility-severity-mnemonic network-address link-5-changed sys-5-config mar s1 bps best-effort vendor-neutral
affects chosen consume debugging disables quickly statically 10.1.1.5 192.168.16.0 209.165.201.1 slide 400 ack ram depends physically hierarchical-topology""".split())
words = lambda s: re.findall(r"[a-z][a-z0-9]+(?:-[a-z0-9]+)*|\d[\d.\-/]*\d", s.lower())
stem = lambda x: re.sub(r"(ing|ed|es|s)$", "", x)
read = lambda p: Path(p).read_text(encoding="utf-8")
exam = set(map(stem, words(read(R / "sources/t216b/txt/exams.txt"))))
slides = {stem(w) for f in glob.glob(str(R / "sources/t216b/txt/m*.txt")) for w in words(read(f))}
allow = set(map(stem, ALLOW)); hits = collections.defaultdict(list)
def scan(where, text):
    text = re.sub(r'\{#[^}]*\}|\[\[@?[\w-]+\||\w+="[^"]*"', "", text)
    for w in words(text):
        s = stem(w)
        if s in slides and s not in exam and s not in allow and w not in ALLOW: hits[w].append(where)
for f in sorted(glob.glob(str(R / "02-content/t216b/chapters/*.md"))):
    for i, l in enumerate(read(f).splitlines(), 1):
        if not l.startswith("::") and not l.startswith("```"): scan(f"{Path(f).name}:{i}", l)
for k in json.loads(read(R / "02-content/t216b/exam-bank.json"))["keys"]: scan("bank " + k["key"], " ".join([k["master"]] if isinstance(k["master"], str) else k["master"]) + " " + k.get("reason", ""))
for t in json.loads(read(R / "02-content/t216b/glossary.json"))["terms"]: scan("glossary " + t["term"], t["term"] + " " + t["ar"])
for w, v in sorted(hits.items()): print(f"SLIDES ONLY  {w}: {', '.join(dict.fromkeys(v))}")
print("exam-only: OK" if not hits else f"{len(hits)} words come from the slides only"); sys.exit(bool(hits))
