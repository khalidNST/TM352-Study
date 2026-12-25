"""Revision-2 checks with Playwright (uses the locally installed Chrome).
Run with the site served on http://127.0.0.1:8352 :  python tools/verify_r2.py
Writes screenshots to verify/r2/ and prints a PASS/FAIL report."""
import json, re, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8352/"
OUT = Path(__file__).resolve().parent.parent / "verify" / "r2"
OUT.mkdir(parents=True, exist_ok=True)
SIZES = {"390": dict(width=390, height=844, mobile=True), "820": dict(width=820, height=1180, mobile=False, touch=True), "1440": dict(width=1440, height=900, mobile=False)}
report, errors = [], []

def check(name, ok, detail=""):
    report.append(("PASS" if ok else "FAIL", name, detail))

def shot(page, size, name, el=None):
    path = OUT / f"{size}-{name}.png"
    (el.screenshot(path=str(path)) if el else page.screenshot(path=str(path)))
    return path

def go(page, h):
    page.evaluate(f"location.hash = {json.dumps(h)}")
    page.wait_for_timeout(700)

def clear_toasts(page):
    page.evaluate("document.querySelectorAll('.toast').forEach(t=>t.remove())")

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome")
    for size, cfg in SIZES.items():
        ctx = browser.new_context(viewport={"width": cfg["width"], "height": cfg["height"]}, is_mobile=cfg.get("mobile", False),
                                  has_touch=cfg.get("mobile", False) or cfg.get("touch", False), device_scale_factor=1, locale="ar")
        page = ctx.new_page()
        page.on("console", lambda m, s=size: errors.append(f"{s} console {m.type}: {m.text}") if m.type == "error" else None)
        page.on("pageerror", lambda e, s=size: errors.append(f"{s} pageerror: {e}"))
        page.goto(BASE + "#/tm352"); page.wait_for_selector(".folders"); page.wait_for_timeout(400); clear_toasts(page)

        # 1. home + الملفات button
        folders_visible = page.locator("#btn-folders").is_visible()
        check(f"{size}: header 'الملفات' button {'hidden on phone' if size == '390' else 'visible'}", folders_visible == (size != "390"))
        shot(page, size, "01-home")

        # 5. edge arrows / bottom bar gone
        check(f"{size}: no edge arrows or bottom bar", page.locator(".edge, .bottombar, .edge-prev, .edge-next").count() == 0)

        # 4. concept in English → Arabic format
        go(page, "#/tm352/f/web/wb-http"); clear_toasts(page)
        shot(page, size, "04-concept-format")

        # rail panel (desktop hover / iPad tap) with prev + next
        if size != "390":
            rail = page.locator("#rail")
            if size == "1440": rail.hover()
            else: rail.tap()
            page.wait_for_timeout(300)
            txt = page.locator(".rail-panel").inner_text()
            check(f"{size}: rail panel shows previous and next file", "الملف السابق" in txt and "الملف التالي" in txt, txt.split("\n")[0])
            shot(page, size, "02-rail-panel")
            page.mouse.click(cfg["width"] // 2, cfg["height"] - 40) if size == "820" else page.mouse.move(cfg["width"] // 2, 400)
            page.wait_for_timeout(200)
            # keyboard on the rail
            page.focus("#rail"); page.keyboard.press("ArrowDown"); page.keyboard.press("ArrowDown")
            focused = page.evaluate("document.activeElement.className")
            check(f"{size}: rail keyboard arrows move focus", "rp" in focused, focused)
            page.keyboard.press("Escape"); page.evaluate("document.activeElement.blur()")

        # 3. floating button menu (phone + iPad)
        fab_visible = page.locator("#fab").is_visible()
        check(f"{size}: floating button visible", fab_visible)
        if fab_visible:
            page.locator("#fab").click(); page.wait_for_timeout(300)
            menu = page.locator(".fab-panel").inner_text()
            check(f"{size}: floating menu has الملفات/السابق/التالي/الفهرس/بحث", all(w in menu for w in ["الملفات", "السابق", "التالي", "الفهرس", "بحث"]))
            shot(page, size, "03-fab-menu")
            page.keyboard.press("Escape"); page.wait_for_timeout(200)

        # 5. Arabic → English reference after click (highlight visible)
        go(page, "#/tm352/f/web/wb-http"); clear_toasts(page)
        ref = page.locator("#wb-http a.ref[data-ref='t-head']").first
        ref.scroll_into_view_if_needed(); ref.click(); page.wait_for_timeout(450)
        pulsing = page.evaluate("document.getElementById('t-head').classList.contains('pulse')")
        in_view = page.evaluate("(()=>{const r=document.getElementById('t-head').getBoundingClientRect();return r.top>=50&&r.bottom<=innerHeight})()")
        check(f"{size}: reference click scrolls to + highlights English term", pulsing and in_view)
        shot(page, size, "05-ref-highlight")

        # 6. trick with label
        trick = page.locator("#wb-http .note.trick").first
        trick.scroll_into_view_if_needed(); page.evaluate("window.scrollBy(0,-120)"); page.wait_for_timeout(200)
        check(f"{size}: trick shows 'تريك' label", "تريك" in trick.inner_text())
        shot(page, size, "06-trick")

        # 7. choice question after submit + location chip
        go(page, "#/tm352/f/web/web-choices"); clear_toasts(page)
        card = page.locator("#web-choices .qcard.choice").nth(1)
        card.scroll_into_view_if_needed()
        card.locator(".opt").nth(1).click(); card.locator(".submit").click(); page.wait_for_timeout(200)
        card.evaluate("c=>{c.scrollIntoView({block:'start'});window.scrollBy(0,-70)}"); page.wait_for_timeout(200)
        fb = card.locator(".feedback")
        check(f"{size}: choice feedback shows answer, Arabic reason and 'انشرح في'", fb.is_visible() and "انشرح في" in fb.inner_text())
        shot(page, size, "07-choice-submitted")
        # chip → explanation, then back
        card.locator("a.where").click(); page.wait_for_timeout(900)
        back = page.locator("#backq").is_visible()
        page.locator("#backq").click(); page.wait_for_timeout(600)
        check(f"{size}: 'انشرح في' jumps to the section and 'ارجع للسؤال' returns", back and page.evaluate("(()=>{const r=document.querySelector('#web-choices .qcard.choice:nth-of-type(2)')||document.querySelectorAll('#web-choices .qcard')[1];const b=r.getBoundingClientRect();return b.bottom>0&&b.top<innerHeight})()"))

        # 8. essay revealed
        go(page, "#/tm352/f/security/security-essays"); clear_toasts(page)
        ess = page.locator("#security-essays .qcard.essay").first
        ess.locator(".reveal-btn").click(); page.wait_for_timeout(200)
        ess.evaluate("c=>{c.scrollIntoView({block:'start'});window.scrollBy(0,-70)}"); page.wait_for_timeout(200)
        check(f"{size}: essay reveal shows English answer then Arabic + chip", "A." in ess.inner_text() and "انشرح في" in ess.inner_text())
        shot(page, size, "08-essay-revealed")

        # final bank: all choice questions by exam + short theory answers
        go(page, "#/tm352/f/exams/x-choices"); clear_toasts(page)
        n_cards = page.locator("#x-choices .qcard.choice").count()
        bank_m = re.search(r"(\d+) اختبار، (\d+) سؤال", (Path(__file__).resolve().parent.parent / "03-site" / "data" / "tm352" / "content.json").read_text(encoding="utf-8"))
        n_papers, n_q = int(bank_m.group(1)), int(bank_m.group(2))
        check(f"{size}: final bank has all {n_q} choice questions ({n_papers} papers)", n_cards == n_q and page.locator("#x-choices .exam-paper").count() == n_papers, str(n_cards))
        bc = page.locator("#x-choices .qcard.choice").first
        bc.locator(".opt").nth(0).click(); bc.locator(".submit").click(); page.wait_for_timeout(200)
        bc.evaluate("c=>{c.scrollIntoView({block:'start'});window.scrollBy(0,-110)}"); page.wait_for_timeout(200)
        check(f"{size}: final bank choice gives feedback", bc.locator(".feedback").is_visible())
        shot(page, size, "11-bank-choice")
        go(page, "#/tm352/f/exams/x-theory-exams"); clear_toasts(page)
        tq = page.locator("#x-theory-exams .qcard.xq").nth(1)
        tq.locator(".reveal-btn").click(); page.wait_for_timeout(200)
        tq.evaluate("c=>{c.scrollIntoView({block:'start'});window.scrollBy(0,-70)}"); page.wait_for_timeout(200)
        check(f"{size}: final bank theory shows short English answer + chip", tq.locator("ul.short li").count() >= 3 and "انشرح في" in tq.inner_text())
        shot(page, size, "12-bank-theory")

        # scroll test (phone + desktop): down into the next file, then back up
        if size in ("390", "1440"):
            go(page, "#/tm352/f/models"); clear_toasts(page); page.wait_for_timeout(1600)
            end_models = page.evaluate("(()=>{const a=document.getElementById('ch-models');return a.offsetTop+a.offsetHeight})()")
            page.evaluate(f"window.scrollTo(0,{end_models} - innerHeight*0.9)"); page.wait_for_timeout(500)
            page.mouse.wheel(0, int(cfg["height"] * 1.2)); page.wait_for_timeout(900)
            t_down = page.evaluate("document.querySelector('.toast')?.textContent||''"); h_down = page.evaluate("location.hash")
            y_before = page.evaluate("scrollY")
            page.wait_for_timeout(500); y_after = page.evaluate("scrollY")
            shot(page, size, "09-scroll-down-toast")
            page.mouse.wheel(0, -int(cfg["height"] * 1.6)); page.wait_for_timeout(900)
            t_up = page.evaluate("document.querySelector('.toast')?.textContent||''"); h_up = page.evaluate("location.hash")
            shot(page, size, "10-scroll-up-toast")
            check(f"{size}: scroll down → hash #/tm352/f/mobweb, no file toast", t_down == "" and h_down == "#/tm352/f/mobweb", f"[{t_down}] {h_down}")
            check(f"{size}: scroll up → hash #/tm352/f/models, no file toast", t_up == "" and h_up == "#/tm352/f/models", f"[{t_up}] {h_up}")
            check(f"{size}: page does not jump after chapter change", abs(y_after - y_before) < 2, f"{y_before}->{y_after}")

        # bidi lines (desktop + phone): element screenshots + logical text check
        if size in ("1440", "390"):
            lines = {"hypervisor": "يعزل كل", "formparam": "استخدم @FormParam مع POST", "service": "نماذج الخدمة (SaaS / PaaS / IaaS)",
                     "port53": "المنفذ Port 53", "readobject": "readObject() ثم"}
            go(page, "#/tm352/f/models"); clear_toasts(page)
            for name, needle in lines.items():
                el = page.locator("main p", has_text=needle).first
                el.scroll_into_view_if_needed(); page.wait_for_timeout(150)
                shot(page, size, f"bidi-{name}", el)
                check(f"{size}: bidi line '{name}' found", el.count() == 1)

        # exam cues (إشارة سؤال)
        go(page, "#/tm352"); clear_toasts(page)
        check(f"{size}: home links to «كيف تنبني أسئلة الفاينل»", page.locator("a.cover-link[href='#/tm352/f/practical/p-build']").is_visible())
        n_cues = len(json.loads((Path(__file__).resolve().parent.parent / "02-content" / "tm352" / "cues.json").read_text(encoding="utf-8"))["cues"])
        go(page, "#/tm352/f/practical/cue-form-user"); clear_toasts(page); page.wait_for_timeout(400)
        cue = page.locator("#cue-form-user")
        in_view = page.evaluate("(()=>{const b=document.getElementById('cue-form-user').getBoundingClientRect();return b.top>=0&&b.top<innerHeight})()")
        check(f"{size}: cue deep link scrolls to the cue", in_view)
        check(f"{size}: every cue is shown once in the reader", page.evaluate("document.querySelectorAll('.note.cue').length") == n_cues)
        check(f"{size}: cue shows label, count, exam phrase with underlined trigger, Expected", "إشارة سؤال" in cue.inner_text() and cue.locator(".badge").inner_text() == "×1"
              and cue.locator(".trig", has_text="values entered by user").count() == 1 and "Expected" in cue.inner_text())
        shot(page, size, "13-cue-in-section")
        shot(page, size, "bidi-cue-form-user", cue)
        shot(page, size, "bidi-cue-integrity", page.locator("#cue-integrity"))
        cue.locator(".badge").click(); page.wait_for_timeout(150)
        check(f"{size}: cue count opens the exam list", "Mock 24-25 Spring" in cue.locator(".pop").inner_text())
        page.mouse.click(5, 300)
        bidi = page.evaluate("""(()=>{const bad=[];document.querySelectorAll('.note.cue').forEach(c=>{
            c.querySelectorAll('.cue-q,.cue-a').forEach(p=>{if(getComputedStyle(p).direction!=='ltr')bad.push(c.id+' en-line not ltr')});
            const ar=c.querySelector(':scope > p[dir=rtl]'); if(!ar||getComputedStyle(ar).direction!=='rtl'){bad.push(c.id+' ar-line not rtl');return}
            const w=document.createTreeWalker(ar,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(n.parentElement.closest('bdi,a.ref,code'))continue;if(/[A-Za-z]/.test(n.textContent))bad.push(c.id+': '+n.textContent.trim())}});return bad})()""")
        check(f"{size}: bidi in every cue (English lines ltr, Arabic line rtl, Latin isolated)", not bidi, "; ".join(bidi[:5]))
        go(page, "#/tm352/f/practical/p-build"); clear_toasts(page); page.wait_for_timeout(300)
        check(f"{size}: «كيف تنبني أسئلة الفاينل» has the skeleton and the rules", page.locator("#p-build-skeleton .note.say").count() >= 10 and page.locator("#p-build-rules").count() == 1)
        shot(page, size, "14-build-page")
        page.locator("#p-build-skeleton").scroll_into_view_if_needed(); page.evaluate("document.getElementById('p-build-skeleton').scrollIntoView()"); page.wait_for_timeout(200)
        shot(page, size, "14b-skeleton")
        go(page, "#/tm352/f/practical/p-build-index"); clear_toasts(page); page.wait_for_timeout(300)
        rows = page.locator(".ci-row").count()
        check(f"{size}: cue index lists every cue", rows == n_cues, f"{rows}/{n_cues}")
        shot(page, size, "15-cue-index")
        page.fill(".ci-filter", "two related keys"); page.wait_for_timeout(150)
        check(f"{size}: cue index filter", page.locator(".ci-row:not([hidden])").count() == 1)
        page.fill(".ci-filter", "")
        for q, want in [("values entered by user", "cue-form-user"), ("MD5", "cue-md5"), ("two related keys", "cue-two-keys")]:
            page.evaluate("document.querySelector('#btn-search').click()"); page.fill("#search-input", q); page.wait_for_timeout(350)
            first = page.locator("#search-results .sr-item").first.get_attribute("href") or ""
            check(f"{size}: search '{q}' returns the cue first", first.endswith("/" + want), first)
            if q == "MD5": shot(page, size, "16-search-cue")
            page.keyboard.press("Escape"); page.evaluate("document.querySelector('#search').hidden=true")
        ctx.close()
    browser.close()

for e in errors: report.append(("FAIL", "console", e))
fails = [r for r in report if r[0] == "FAIL"]
for r in report: print(f"{r[0]}  {r[1]}" + (f"   [{r[2]}]" if r[2] else ""))
print(f"\n{len(report) - len(fails)} passed, {len(fails)} failed; screenshots in {OUT}")
sys.exit(1 if fails else 0)
