"""T216B + multi-course checks with Playwright (Chrome). Needs the local server on :8352 (launch config "site").
Screenshots go to sources/t216b/_figures/shots (local only). Prints PASS/FAIL lines and a summary."""
import re, sys, json
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "sources" / "t216b" / "_figures" / "shots"; OUT.mkdir(parents=True, exist_ok=True)
BASE = "http://localhost:8352/"
SIZES = {"390": (390, 844), "820": (820, 1180), "1440": (1440, 900)}
res = []; errors = []
def check(name, ok, info=""):
    res.append(ok); print(("PASS  " if ok else "FAIL  ") + name + (f"   [{info}]" if info else ""))
def go(pg, h):
    pg.goto(BASE + h); pg.wait_for_timeout(900); pg.evaluate("document.querySelectorAll('.toast').forEach(t=>t.remove())")
def shot(pg, name, size): pg.screenshot(path=str(OUT / f"{size}-{name}.png"))
def at(pg, sel, dy=-90):
    pg.locator(sel).first.scroll_into_view_if_needed(); pg.evaluate(f"window.scrollBy(0,{dy})"); pg.wait_for_timeout(250)

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome")
    for size, (w, h) in SIZES.items():
        ctx = b.new_context(viewport={"width": w, "height": h}, has_touch=size != "1440", is_mobile=size == "390")
        pg = ctx.new_page(); pg.on("console", lambda m: m.type == "error" and errors.append(m.text)); pg.on("pageerror", lambda e: errors.append(str(e)))
        go(pg, "#/"); shot(pg, "01-course-picker", size)
        check(f"{size}: picker lists both courses", pg.locator(".folders.courses .folder").count() == 2)
        go(pg, "#/t216b"); shot(pg, "02-t216b-folders", size)
        check(f"{size}: T216B index has 14 folders and the exam structure", pg.locator(".folders .folder").count() == 14 and "50 درجة" in pg.inner_text(".intro"))
        go(pg, "#/t216b/f/acl/a-place"); at(pg, "#a-place a.ref")
        pg.locator("#a-place a.ref").first.click(); pg.wait_for_timeout(500); shot(pg, "03-theory-ref-highlight", size)
        check(f"{size}: [[ref]] pulses its English term", pg.locator(".term.pulse").count() >= 1)
        go(pg, "#/t216b/f/practical/p-ex-sep24"); pg.locator("#fig-topo-sep24 .fig-draw").click()
        for _ in range(3): pg.locator("#fig-topo-sep24 .fs-next").click()
        at(pg, "#fig-topo-sep24", -60); shot(pg, "04-ospf-step-mode", size)
        check(f"{size}: OSPF practice step 4 shows R3 + 3 networks", pg.locator("#fig-topo-sep24 .fx.on").count() == 4)
        at(pg, ".aclb"); shot(pg, "05-acl-builder", size)
        go(pg, "#/t216b/f/practical/p-wildcard"); at(pg, ".wpractice"); pg.locator(".wp-chip").nth(1).click(); pg.wait_for_timeout(200); shot(pg, "06-wildcard-practice", size)
        check(f"{size}: wildcard practice gives 0.0.0.31", "0.0.0.31" in pg.inner_text(".wp-out"))
        go(pg, "#/t216b/f/practical/p-syslog"); at(pg, "#p-syslog .syslog"); pg.locator("#p-syslog .sl-sev").first.click(); pg.wait_for_timeout(200); shot(pg, "07-syslog-anatomy", size)
        check(f"{size}: tapping a syslog part names the field", "Severity" in pg.inner_text("#p-syslog .sl-out >> nth=0"))
        go(pg, "#/t216b/f/theory/th-acl"); at(pg, "#tq-1"); shot(pg, "11-theory-file", size)
        check(f"{size}: theory file: question, short answer, Arabic explanation", pg.locator("article.tq").count() > 150 and pg.locator("article.tq:not(:has(.ar-pts li))").count() == 0 and pg.locator("article.tq:not(:has(.na, .t-rows))").count() == 0)
        go(pg, "#/t216b/f/acl/acl-choices"); card = pg.locator("#acl-choices .qcard").first
        card.locator(".opt").first.click(); card.locator(".submit").click(); pg.wait_for_timeout(200); at(pg, "#acl-choices .qcard"); shot(pg, "08-choice-submitted", size)
        check(f"{size}: choice feedback shows", card.locator(".feedback").is_visible())
        go(pg, "#/t216b"); pg.evaluate("document.getElementById('btn-search').click()"); pg.wait_for_timeout(200)
        pg.locator("#search-all").check(); pg.fill("#search-input", "Diffie"); pg.wait_for_timeout(600); shot(pg, "09-search-all-courses", size)
        check(f"{size}: 'كل المواد' search shows both courses", pg.locator(".sr-course").count() == 2)
        pg.keyboard.press("Escape")
        if size == "390":
            go(pg, "#/t216b/f/nat"); pg.locator("#fab").click(); pg.wait_for_timeout(300); shot(pg, "10-fab-menu-phone", size)
            check("390: FAB menu has المواد and الملفات", pg.locator("#fm-courses").is_visible() and pg.locator("#fm-folders").get_attribute("href") == "#/t216b")
        sw = pg.evaluate("document.documentElement.scrollWidth - innerWidth"); check(f"{size}: no horizontal page scroll", sw <= 0, str(sw))
        ctx.close()
    # behaviour tests (desktop)
    ctx = b.new_context(viewport={"width": 1440, "height": 900}); pg = ctx.new_page()
    pg.on("console", lambda m: m.type == "error" and errors.append(m.text)); pg.on("pageerror", lambda e: errors.append(str(e)))
    go(pg, "#/t216b/f/acl"); pg.wait_for_timeout(500)
    pg.evaluate("document.getElementById('ch-security').scrollIntoView()"); pg.mouse.wheel(0, 300); pg.wait_for_timeout(900)
    check("scroll down → hash #/t216b/f/security", pg.evaluate("location.hash") == "#/t216b/f/security", pg.evaluate("location.hash"))
    pg.evaluate("document.getElementById('ch-acl').scrollIntoView()"); pg.mouse.wheel(0, 300); pg.wait_for_timeout(900)
    check("scroll up → hash #/t216b/f/acl", pg.evaluate("location.hash") == "#/t216b/f/acl", pg.evaluate("location.hash"))
    check("الملفات → #/t216b, المواد → #/", pg.get_attribute("#btn-folders", "href") == "#/t216b" and pg.get_attribute("#btn-courses", "href") == "#/")
    go(pg, "#/f/web"); check("old #/f/web → #/tm352/f/web", pg.evaluate("location.hash") == "#/tm352/f/web")
    go(pg, "#/ch/2"); check("old #/ch/2 → #/tm352/f/…", pg.evaluate("location.hash").startswith("#/tm352/f/"), pg.evaluate("location.hash"))
    go(pg, "#/glossary"); check("old #/glossary → #/tm352/glossary", pg.evaluate("location.hash") == "#/tm352/glossary")
    go(pg, "#/t216b/f/nat/n-types"); pg.wait_for_timeout(1500); go(pg, "#/tm352/f/web/wb-http"); pg.wait_for_timeout(1500)
    pr = pg.evaluate("[localStorage.getItem('t216b.progress.v1'), localStorage.getItem('tm352.progress.v2')]")
    check("progress saved per course", bool(pr[0]) and bool(pr[1]) and json.loads(pr[0])["slug"] == "nat", str(pr[0])[:60])
    go(pg, "#/"); check("picker shows the last position", pg.locator(".last-pos").count() == 2)
    for line, token, h in [("طبّق الـ ACL على S0/0/0 باتجاه in", "S0/0/0", "#/t216b/f/practical/p-acl-std"), ("الـ wildcard هو 0.0.0.255 للشبكة /24", "0.0.0.255", "#/t216b/f/acl/a-wildcard"),
                           ("استخدم ip nat inside source list 1 pool NAT-POOL1 overload", "ip nat inside source list 1 pool NAT-POOL1 overload", "#/t216b/f/practical/p-nat"), ("الـ DR هو الراوتر صاحب أعلى Router ID", "Router ID", "#/t216b/f/ospf/o-rid")]:
        go(pg, h)
        el = pg.locator(".ex-line", has_text=line.split(" ")[0]).filter(has_text=token).first
        ok = el.count() > 0 and el.locator("bdi.en", has_text=token).count() > 0 and el.get_attribute("dir") == "rtl"
        if ok: el.scroll_into_view_if_needed(); pg.evaluate("window.scrollBy(0,-120)"); pg.screenshot(path=str(OUT / f"1440-bidi-{token.split()[0].replace('/', '-')}.png"))
        check(f"bidi: “{line}” isolates {token}", ok)
    ctx.close(); b.close()
site = "\n".join(f.read_text(encoding="utf-8", errors="ignore") for f in (ROOT / "03-site").rglob("*") if f.suffix in (".json", ".html", ".js", ".css"))
for pat in [r"Mostafa", r"Othman", r"essmat", r"111\s*404", r"716-817-759", r"12590", r"ITR[- ]?Learning", r"khalid", r"22511493"]:
    check(f"no '{pat}' in 03-site", not re.search(pat, site, re.I))
check("no console errors", not errors, "; ".join(errors[:3]))
print(f"\n{sum(res)} passed, {len(res) - sum(res)} failed; screenshots in {OUT}")
sys.exit(0 if all(res) else 1)
