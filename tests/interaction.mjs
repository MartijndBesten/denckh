// End-to-end controle van de interactieve kern en de rest van de homepage.
// Gebruik: npm run build && npx http-server out -p 8711 -s  (tweede terminal)  →  node tests/interaction.mjs
// Vereist Playwright (globaal of via npx). Geen testdata verlaat de browser.
import { chromium } from "playwright";
import crypto from "node:crypto";
import fs from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:8711/";
// het aantal openbare projecten volgt uit de export van de centrale projectcatalogus
const AANTAL = JSON.parse(fs.readFileSync(new URL("../src/data/projecten.json", import.meta.url), "utf8")).projecten.length;
const results = [];
const check = (name, ok, detail = "") => { results.push({ name, ok, detail }); console.log(`${ok ? "OK  " : "FAIL"} ${name}${detail ? ` · ${detail}` : ""}`); };

async function page(browser, { width = 1440, height = 900, mobile = false, reduced = false, path = "" } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, isMobile: mobile, hasTouch: mobile, reducedMotion: reduced ? "reduce" : "no-preference" });
  // STUB_EXTERNAL=1: externe adressen (de bezoekersteller) leeg beantwoorden in een omgeving zonder internet.
  if (process.env.STUB_EXTERNAL === "1") await ctx.route(/^https:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.fulfill({ status: 200, contentType: "text/javascript", body: "" }));
  const p = await ctx.newPage();
  const errors = [];
  p.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(new URL(path, BASE).href, { waitUntil: "networkidle" });
  await p.waitForTimeout(500);
  return { p, ctx, errors };
}

async function drawCircle(p, touch = false, ctx = null) {
  const dot = await p.locator(".punt__dot").boundingBox();
  const zone = await p.locator(".punt__zone").boundingBox();
  const cx = zone.x + zone.width / 2, cy = zone.y + zone.height / 2, r = Math.min(zone.width, zone.height) * 0.3;
  const pts = Array.from({ length: 61 }, (_, i) => [cx + Math.cos((i / 60) * Math.PI * 2) * r, cy + Math.sin((i / 60) * Math.PI * 2) * r]);
  const sx = dot.x + dot.width / 2, sy = dot.y + dot.height / 2;
  if (touch) {
    const cdp = await ctx.newCDPSession(p);
    const t = (type, x, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
    await t("touchStart", sx, sy);
    for (const [x, y] of pts) { await t("touchMove", x, y); await p.waitForTimeout(10); }
    await t("touchEnd", 0, 0);
  } else {
    await p.mouse.move(sx, sy); await p.mouse.down();
    for (const [x, y] of pts) { await p.mouse.move(x, y, { steps: 2 }); await p.waitForTimeout(6); }
    await p.mouse.up();
  }
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });

// 1 · desktop: tekenen → kijken → lezen → vorm
{
  const { p, ctx, errors } = await page(browser);
  check("hero: punt staat in de kop", (await p.locator(".punt--idle").count()) === 1);
  check("hero: goedgekeurde intro (meedenken en maken)", /Daar denk ik graag over mee, en waar het helpt maak ik het ook\./.test((await p.locator(".punt__intro").textContent()) ?? ""));
  const ghost = await p.locator(".punt__ghost").getAttribute("d");
  check("hero: hulplijn is de Denckh-krul (vier bochten na de aanloop)", (ghost?.match(/C /g) ?? []).length === 5, `${(ghost?.match(/C /g) ?? []).length} bochten`);
  check("hero: favicon en OG-beeld ongewijzigd", (await p.locator('link[rel="icon"]').getAttribute("href")) === "/favicon.svg" && (await p.locator('meta[property="og:image"]').getAttribute("content")) === "https://denckh.nl/og.png");
  await drawCircle(p);
  check("hero: hulplijn verdwijnt zodra je tekent", (await p.locator(".punt__ghost").count()) === 0);
  await p.waitForTimeout(400);
  check("kijken: meetlijnen verschijnen", (await p.locator(".punt__look .look-line").count()) >= 4);
  await p.waitForTimeout(1800);
  const say = await p.locator(".punt__say").textContent();
  check("lezen: cirkel wordt als bediening gelezen", /rond/i.test(say ?? ""), say ?? "");
  await p.getByRole("button", { name: "Zal ik er vorm aan geven?" }).click();
  await p.waitForTimeout(1500);
  const slider = p.getByRole("slider", { name: "Draaiknop" });
  check("vorm: draaiknop is bedienbaar element", (await slider.count()) === 1);
  await slider.focus(); await p.keyboard.press("ArrowRight"); await p.keyboard.press("ArrowRight");
  check("vorm: draaiknop reageert op toetsen", (await slider.getAttribute("aria-valuenow")) === "44");
  await p.fill("#punt-idee", "een uitleg bij een machine");
  await p.getByRole("button", { name: "Vertel", exact: true }).click();
  check("vraag: voorbeeldreactie noemt het idee", /een uitleg bij een machine/.test((await p.locator(".punt__reply").textContent()) ?? ""));
  await p.waitForTimeout(900);
  check("idee: vorm krijgt een kader met onderwerp", ((await p.locator(".idea-title").textContent()) ?? "") === "Machine");
  check("idee: knop regelt iets uit het idee", /detailniveau/.test((await slider.getAttribute("aria-valuetext")) ?? ""), (await slider.getAttribute("aria-valuetext")) ?? "");
  check("idee: drie aantekeningen bij drie delen", (await p.locator(".punt__notes li").count()) === 3);
  await p.fill("#punt-idee", "een webshop voor mijn bakkerij");
  await p.getByRole("button", { name: "Vertel", exact: true }).click();
  await p.waitForTimeout(300);
  check("idee: ander idee, andere vorm", ((await p.locator(".idea-title").textContent()) ?? "") === "Bakkerij" && /aantal/.test((await slider.getAttribute("aria-valuetext")) ?? ""));
  const mail = decodeURIComponent((await p.locator(".contact-return__form").getAttribute("data-mailto")) ?? "");
  check("mail: concreet voorstel gaat mee", /Wat het zou kunnen worden:/.test(mail) && /webshop voor mijn bakkerij/.test(mail), mail.slice(0, 80));
  const href = await p.locator(".contact-return__form").evaluate((f) => f.closest("section") !== null);
  check("contact: sectie aanwezig", href);
  const sketchNote = await p.locator(".contact-return__sketch").count();
  check("contact: jouw schets reist mee", sketchNote === 1);
  const wm = await p.locator(".site-header .wordmark__dot").getAttribute("data-kind");
  check("woordmerk: punt neemt de vorm aan", wm === "knop", wm ?? "");
  check("desktop: geen console-errors", errors.length === 0, errors.join(" | "));
  await ctx.close();
}

// 1b · ideeënkaart: één korte vraag bij een aangeraakt punt
{
  const { p, ctx } = await page(browser);
  const dot = await p.locator(".punt__dot").boundingBox(); const zone = await p.locator(".punt__zone").boundingBox();
  const cx = zone.x + zone.width / 2, cy = zone.y + zone.height / 2, r = Math.min(zone.width, zone.height) * 0.25;
  await p.mouse.move(dot.x + dot.width / 2, dot.y + dot.height / 2); await p.mouse.down();
  for (let i = 0; i <= 160; i++) { const t = (i / 160) * Math.PI * 6; await p.mouse.move(cx + Math.cos(t) * r * (0.5 + 0.5 * Math.sin(i / 13)) + (i - 80) * 1.2, cy + Math.sin(t * 1.3) * r * 0.8, { steps: 1 }); await p.waitForTimeout(3); }
  await p.mouse.up(); await p.waitForTimeout(2300);
  await p.getByRole("button", { name: "Zal ik er vorm aan geven?" }).click(); await p.waitForTimeout(1600);
  const kern = p.getByRole("button", { name: "de kern" });
  check("kaart: krabbel wordt een kaart met 'de kern'", (await kern.count()) === 1);
  if (await kern.count()) { await kern.click(); await p.waitForTimeout(200); }
  check("kaart: aanraken toont één korte vraag", ((await p.locator(".punt__say").textContent()) ?? "") === "Is dit waar het eigenlijk om draait?");
  await ctx.close();
}

// 2 · toetsenbord: Enter pakt de punt, pijltjes tekenen, Enter laat los
{
  const { p, ctx, errors } = await page(browser);
  await p.locator(".punt__dot").focus();
  await p.keyboard.press("Enter");
  for (let i = 0; i < 12; i++) await p.keyboard.press("ArrowRight");
  for (let i = 0; i < 4; i++) await p.keyboard.press("ArrowDown");
  await p.keyboard.press("Enter");
  await p.waitForTimeout(2300);
  check("toetsenbord: tekenen en loslaten werkt", (await p.locator(".punt__say").count()) === 1, (await p.locator(".punt__say").textContent()) ?? "");
  check("toetsenbord: geen console-errors", errors.length === 0, errors.join(" | "));
  await ctx.close();
}

// 3 · voorbeeld afspelen
{
  const { p, ctx } = await page(browser);
  await p.getByRole("button", { name: "of bekijk een voorbeeld" }).click();
  await p.waitForTimeout(3500);
  const exSay = (await p.locator(".punt__say").textContent()) ?? "";
  check("voorbeeld: één rustige cirkel, gelezen als rond en gesloten", /rond/i.test(exSay), exSay);
  await ctx.close();
}

// 3b · voorbeeldreeks: elke klik tekent de volgende tekening, en dezelfde engine maakt er iets anders van
{
  const { p, ctx, errors } = await page(browser);
  const forms = [], inks = [];
  await p.getByRole("button", { name: "of bekijk een voorbeeld" }).click();
  for (let i = 0; i < 7; i++) {
    await p.waitForTimeout(3600);
    inks.push(await p.locator(".punt__ink").getAttribute("d"));
    await p.getByRole("button", { name: "Zal ik er vorm aan geven?" }).click();
    await p.waitForTimeout(1500);
    const kind = await p.locator(".punt__svg .fw").first().getAttribute("class");
    forms.push((kind ?? "").replace("fw fw--", ""));
    if (i === 1) { // regelaar: echt schuifbaar
      const s = p.getByRole("slider", { name: "Regelaar" }); await s.focus(); await p.keyboard.press("ArrowRight");
      check("voorbeelden: regelaar is echt schuifbaar", (await s.getAttribute("aria-valuenow")) === "52");
    }
    if (i === 4) { // kaart: punten echt aanklikbaar, met één korte vraag
      const kern = p.getByRole("button", { name: "de kern" });
      if (await kern.count()) await kern.click();
      check("voorbeelden: kaartpunten zijn aanklikbaar", /\?$/.test((await p.locator(".punt__say").textContent()) ?? ""));
    }
    if (i < 6) await p.getByRole("button", { name: "nog een voorbeeld" }).click();
  }
  check("voorbeelden: reeks laat zes verschillende kanten zien", forms.slice(0, 6).join(",") === "knob,slider,screen,chart,map,map", forms.join(","));
  check("voorbeelden: na de laatste weer de eerste", forms[6] === "knob", forms[6]);
  check("voorbeelden: elk voorbeeld heeft eigen geometrie", new Set(inks.slice(0, 6)).size === 6);
  check("voorbeelden: geen console-errors", errors.length === 0, errors.join(" | "));
  // eigen tekening daarna: voorbeeldstatus lekt niet
  await p.getByRole("button", { name: "Nog een idee" }).click();
  await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await p.waitForTimeout(300);
  const dot = await p.locator(".punt__dot").boundingBox(), zone = await p.locator(".punt__zone").boundingBox();
  await p.mouse.move(dot.x + dot.width / 2, dot.y + dot.height / 2); await p.mouse.down();
  for (let i = 0; i <= 40; i++) await p.mouse.move(zone.x + zone.width * (0.15 + 0.7 * (i / 40)), zone.y + zone.height * 0.5, { steps: 2 });
  await p.mouse.up(); await p.waitForTimeout(2300);
  check("eigen tekening na voorbeelden: eigen lezing, geen voorbeeldknop", /schaal|rechte/i.test((await p.locator(".punt__say").textContent()) ?? "") && (await p.getByRole("button", { name: "nog een voorbeeld" }).count()) === 0);
  await ctx.close();
}

// 3d · dezelfde reeks op mobiel (touch), ook op een smal scherm
for (const [w, h] of [[390, 844], [320, 640]]) {
  const { p, ctx, errors } = await page(browser, { width: w, height: h, mobile: true });
  const forms = [];
  await p.getByRole("button", { name: "of bekijk een voorbeeld" }).tap();
  for (let i = 0; i < 6; i++) {
    await p.waitForTimeout(3600);
    await p.getByRole("button", { name: "Zal ik er vorm aan geven?" }).tap();
    await p.waitForTimeout(1500);
    forms.push(((await p.locator(".punt__svg .fw").first().getAttribute("class")) ?? "").replace("fw fw--", ""));
    if (i < 5) await p.getByRole("button", { name: "nog een voorbeeld" }).tap();
  }
  check(`voorbeelden op ${w}px: dezelfde zes kanten`, forms.join(",") === "knob,slider,screen,chart,map,map", forms.join(","));
  check(`voorbeelden op ${w}px: geen overflow, geen errors`, (await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0 && errors.length === 0, errors.join(" | "));
  await ctx.close();
}

// 3c · broncode: Deegh-voorbeeld volgt het echte logo, en de engine kent geen voorbeeld-uitzonderingen
{
  const ex = fs.readFileSync(new URL("../src/lib/ink/examples.ts", import.meta.url), "utf8");
  check("voorbeelden: Deegh-geometrie verwijst naar het echte logo", ex.includes("public/images/deegh-logo.png") && fs.existsSync(new URL("../public/images/deegh-logo.png", import.meta.url)) && /key: "deegh"/.test(ex));
  const engine = ["src/lib/ink/analyze.ts", "src/lib/ink/forms.ts", "src/lib/ink/interpret.ts", "src/lib/ink/concept.ts", "src/components/punt/PuntStage.tsx", "src/components/punt/FormWidget.tsx"]
    .map((f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), "utf8")).join("\n");
  check("voorbeelden: geen Deegh- of voorbeeldspecifieke analyse in de engine", !/deegh/i.test(engine) && !/example\.key/.test(engine));
}

// 4 · mobiel met touch
{
  const { p, ctx, errors } = await page(browser, { width: 390, height: 844, mobile: true });
  await p.waitForTimeout(1500);
  const g = await p.locator(".punt__ghost").boundingBox(), hint = await p.locator(".punt__hint-main").boundingBox();
  // sinds B-103 staat onder de intro één regel met de soorten werk (ca. 27 px); de grenzen zijn daarop aangepast
  check("hero: soorten werk direct in beeld", /websites\s+apps\s+spellen\s+slimme techniek/i.test((await p.locator(".hero__maakt").innerText()).replace(/\s+/g, " ")) && (await p.locator(".hero__maakt").boundingBox()).y < 450);
  check("mobiel: compacte hulplijn, 'begin met een punt' eerder in beeld", g.height < 440 && g.y + g.height < hint.y && hint.y < 730, `h ${Math.round(g.height)}, hint ${Math.round(hint.y)}`);
  const before = await p.evaluate(() => scrollY);
  await drawCircle(p, true, ctx);
  await p.waitForTimeout(400);
  check("touch: tekenen scrolt de pagina niet", (await p.evaluate(() => scrollY)) === before);
  await p.waitForTimeout(1800);
  check("touch: lezing verschijnt", (await p.locator(".punt__say").count()) === 1);
  check("mobiel: geen console-errors", errors.length === 0, errors.join(" | "));
  await ctx.close();
}

// 4b · mobiel: een tekening groter dan het vlak duwt de tekst omlaag; lijn, aantekeningen en tekst vallen niet over elkaar
{
  const { p, ctx, errors } = await page(browser, { width: 393, height: 852, mobile: true });
  const dot = await p.locator(".punt__dot").boundingBox(), zone = await p.locator(".punt__zone").boundingBox();
  const r = zone.width * 0.43, cx = zone.x + zone.width / 2, cy = zone.y + r + 20, sx = dot.x + dot.width / 2, sy = dot.y + dot.height / 2;
  const cdp = await ctx.newCDPSession(p);
  const t = (type, x, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
  await t("touchStart", sx, sy);
  for (let i = 1; i <= 20; i++) { await t("touchMove", sx, sy + (cy - r * 0.95 - sy) * (i / 20)); await p.waitForTimeout(8); }
  for (let i = 0; i <= 70; i++) { const a = -Math.PI * 0.6 + (i / 70) * Math.PI * 2; await t("touchMove", cx + Math.cos(a) * r, cy + Math.sin(a) * r); await p.waitForTimeout(8); }
  await t("touchEnd", 0, 0);
  await p.waitForTimeout(3500);
  const gap = await p.evaluate(() => { const look = document.querySelector(".punt__look").getBoundingClientRect(), say = document.querySelector(".punt__say").getBoundingClientRect(); return Math.round(say.top - look.bottom); });
  check("mobiel: grote tekening, tekst staat onder de aantekeningen", gap >= 8, `${gap}px ruimte`);
  const z = await p.evaluate(() => [".punt__copy", ".punt__svg"].map((q) => Number(getComputedStyle(document.querySelector(q)).zIndex)));
  check("hero: intro ligt boven de lijn (leesbaar)", z[0] > z[1], z.join(" > "));
  check("mobiel: grote tekening, geen console-errors", errors.length === 0, errors.join(" | "));
  await ctx.close();
}

// 4c · 320 px: na vorm en idee valt niets in het paneel buiten beeld (invulveld, knop, aantekeningen)
{
  const { p, ctx } = await page(browser, { width: 320, height: 700, mobile: true });
  await p.getByRole("button", { name: "of bekijk een voorbeeld" }).click();
  await p.waitForTimeout(6000);
  await p.getByRole("button", { name: "Zal ik er vorm aan geven?" }).click();
  await p.waitForTimeout(2500);
  await p.locator("#punt-idee").fill("een webshop voor mijn bakkerij");
  await p.getByRole("button", { name: "Vertel", exact: true }).click();
  await p.waitForTimeout(2000);
  const out = await p.evaluate(() => [...document.querySelectorAll(".punt__panel *")].filter((e) => e.getBoundingClientRect().right > innerWidth + 0.5).map((e) => e.className || e.tagName).slice(0, 4));
  check("320 px: paneel met idee past in beeld", out.length === 0, out.join(", "));
  await ctx.close();
}

// 5 · reduced motion: geen ademende punt, titels recht
{
  const { p, ctx } = await page(browser, { reduced: true });
  const anim = await p.locator(".punt__dot").evaluate((el) => getComputedStyle(el, "::after").animationName);
  check("reduced motion: punt ademt niet", anim === "none", anim);
  await p.locator("#idee-titel").scrollIntoViewIfNeeded();
  const rot = await p.locator(".settle__ch").first().evaluate((el) => getComputedStyle(el).getPropertyValue("--rot"));
  check("reduced motion: letters staan recht", /^0(deg)?$/.test(rot.trim()), rot);
  await ctx.close();
}

// 6 · projecten: vormen starten pas als het beeld in zicht is, stappen zijn klikbaar
{
  const { p, ctx, errors } = await page(browser, { width: 390, height: 844, mobile: true });
  const fig = p.locator(".construct").first();
  const box = await fig.evaluate((el) => { const r = el.getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; });
  // Midden van het beeld op 90% van de schermhoogte: binnen de eerste 4% van de scrollweg (Construct.tsx), dus
  // gegarandeerd nog de schets, ongeacht het aantal vormen (O-38: 80% lag al voorbij die grens).
  await p.evaluate(({ top, h }) => scrollTo(0, top + h / 2 - innerHeight * 0.9), box);
  await p.waitForTimeout(400);
  check("construct: nog een lijn zolang het beeld binnenkomt", (await fig.locator(".construct__line.is-sketch").count()) === 1);
  await p.evaluate(({ top, h }) => scrollTo(0, top + h / 2 - innerHeight * 0.55), box);
  await p.waitForTimeout(900);
  const merk = fig.getByRole("button", { name: "een merk" });
  await merk.click();
  await p.waitForTimeout(1200);
  check("construct: stap is klikbaar", (await merk.getAttribute("aria-current")) === "step");
  check("construct: Deegh-logo in de stap merk", (await fig.locator(".construct__details.is-on image").count()) === 1);
  check("construct: echt Deegh-logo (PNG), lijn maakt plaats", (await fig.locator('.construct__details.is-on image[href="/images/deegh-logo.png"]').count()) === 1 && (await fig.locator(".construct__line").evaluate((e) => getComputedStyle(e).opacity)) === "0");
  // homepage: alleen Deegh en TCLP, plus een link naar alle projecten (B-090)
  check("homepage: precies twee projecten, Deegh en TCLP", (await p.locator("article.case h3").allTextContents()).join(",") === "Deegh,TCLP");
  check("homepage: link 'Bekijk alle projecten →' naar /projecten/", (await p.getByRole("link", { name: "Bekijk alle projecten →" }).getAttribute("href")) === "/projecten/");
  // de knop: jouw lijn bladert door de overige projecten; de wisselende naam telt niet mee voor schermlezers
  const all = p.locator(".all-link");
  await all.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await p.waitForTimeout(400);
  const d0 = await all.locator(".all-link__line").getAttribute("d");
  await p.waitForTimeout(2600);
  check("knop alle projecten: lijn bladert door de projecten", d0 !== (await all.locator(".all-link__line").getAttribute("d")) && (await all.locator(".all-link__now").textContent()) !== "");
  check("knop alle projecten: toegankelijke naam blijft gelijk", (await p.getByRole("link", { name: "Bekijk alle projecten →", exact: true }).count()) === 1 && (await all.locator(".all-link__now").getAttribute("aria-hidden")) === "true");
  check("homepage: geen 'Ook gemaakt' meer", (await p.locator(".more__item").count()) === 0);
  // Dit maakt Denckh: zes uitgelichte projecten direct onder de hero, in de vier soorten werk (B-103)
  check("homepage: zes uitgelichte projecten met echte beelden", (await p.locator("#gemaakt .pf-card").count()) === 6 && (await p.locator("#gemaakt .pf-card__beeld img").count()) === 6);
  check("homepage: vier soorten werk als filter", (await p.locator("#gemaakt .pf__filter button").count()) === 5);
  check(`homepage: knop naar alle ${AANTAL} projecten`, (await p.getByRole("link", { name: `Bekijk alle ${AANTAL} projecten` }).getAttribute("href")) === "/projecten/");
  const tclp = p.locator(".case--tclp");
  check("projecten: TCLP met link naar tclp.nl", (await tclp.locator("h3").textContent()) === "TCLP" && (await tclp.getByRole("link", { name: "tclp.nl" }).getAttribute("href")) === "https://tclp.nl");
  await tclp.getByRole("button", { name: "alle partijen verbonden" }).click();
  await p.waitForTimeout(1200);
  check("projecten: TCLP-stap 'alle partijen verbonden' is klikbaar", (await tclp.getByRole("button", { name: "alle partijen verbonden" }).getAttribute("aria-current")) === "step");
  check("homepage: geen console-errors", errors.length === 0, errors.join(" | "));
  await ctx.close();
}

// 6a · /projecten/: het volledige openbare portfolio als kaarten, met daaronder de lijnanimaties
{
  const { p, ctx, errors } = await page(browser, { width: 390, height: 844, mobile: true, path: "projecten/" });
  check("projectenpagina: kop en vijf uitgewerkte projecten", (await p.locator("h1").textContent()) === "Wat er al vorm kreeg." && (await p.locator("article.case h3").allTextContents()).join(",") === "Deegh,Een koffer die zichzelf uitlegt,Loflijn,LYEV.,TCLP");
  check("projectenpagina: elk project bouwt zich op uit een lijn", (await p.locator("article.case .construct").count()) === 5);
  // het portfolio bovenaan: alle openbare projecten uit de export van de projectcatalogus, te filteren op soort werk (B-103)
  const cards = p.locator(".pf-card");
  check(`portfolio: ${AANTAL} projecten, Raadkoord. voorop`, (await cards.count()) === AANTAL && (await cards.first().locator("h3").textContent()) === "Raadkoord.", `${await cards.count()} kaarten`);
  check("portfolio: elk project heeft een beeld met alt-tekst of een vorm", (await p.locator(".pf-card__beeld img[alt]:not([alt=''])").count()) + (await p.locator(".pf-card__vorm").count()) === AANTAL);
  check("portfolio: geen niet-vrijgegeven projecten", !/Thuis\.|\bTijd\.|Rustmoment|RANK11|Kom naar de kerk|TRILUX|LiveLink/.test(await p.locator(".pf").innerText()));
  await p.getByRole("button", { name: /Interactieve spellen & ervaringen/ }).click();
  check("portfolio: filter op spellen toont Raadkoord., Ter Plaatse en de presentatie", (await cards.locator("h3").allTextContents()).join(",") === "Raadkoord.,Ter Plaatse,Een presentatie die je bedient" && (await p.getByRole("button", { name: /Interactieve spellen/ }).getAttribute("aria-pressed")) === "true");
  await p.getByRole("button", { name: /^Alles/ }).click();
  check("portfolio: Alles toont weer alle projecten", (await cards.count()) === AANTAL);
  check("portfolio: OKKIE. linkt naar de projectpagina en okkiedarts.nl", (await cards.filter({ hasText: "OKKIE." }).getByRole("link", { name: "okkiedarts.nl" }).getAttribute("href")) === "https://okkiedarts.nl" && (await cards.filter({ hasText: "OKKIE." }).getByRole("link", { name: /Bekijk het project/ }).getAttribute("href")) === "/projecten/okkie/");
  check("portfolio: Ter Plaatse staat eerlijk als speelbare demo", (await cards.filter({ hasText: "Ter Plaatse" }).locator(".pf-card__status").textContent()) === "speelbare demo");
  check("projectenpagina: geen losse sectie 'Ook gemaakt' meer", (await p.locator(".more__item").count()) === 0);
  check("projectenpagina: menu-item Projecten wijst hierheen", (await p.getByRole("navigation", { name: "Hoofdnavigatie" }).getByRole("link", { name: "Projecten" }).getAttribute("href")) === "/projecten/");
  const sitemap = await (await p.request.get(new URL("sitemap.xml", BASE).href)).text();
  check("projectenpagina: in de sitemap", sitemap.includes("https://denckh.nl/projecten/<"));
  check("projectenpagina: geen console-errors", errors.length === 0, errors.join(" | "));
  await ctx.close();
}

// 6b · desktop: stappen reageren al als je eroverheen gaat
{
  const { p, ctx } = await page(browser);
  const fig = p.locator(".construct").first();
  await fig.evaluate((el) => { const r = el.getBoundingClientRect(); scrollTo({ top: r.top + scrollY + r.height / 2 - innerHeight * 0.6, behavior: "instant" }); });
  await p.waitForTimeout(500);
  const shop = fig.getByRole("button", { name: "een plek om te bestellen" });
  await shop.hover();
  await p.waitForTimeout(1300);
  check("construct: stap verandert al bij aanwijzen", (await shop.getAttribute("aria-current")) === "step");
  await ctx.close();
}

// 6d · Deegh-eindbeeld: de menu-items schuiven nergens over elkaar, ook niet op een smal scherm
for (const [w, h, mobile] of [[320, 700, true], [393, 852, true], [1440, 900, false]]) {
  const { p, ctx } = await page(browser, { width: w, height: h, mobile });
  const fig = p.locator(".construct").first();
  await fig.evaluate((el) => { const r = el.getBoundingClientRect(); scrollTo({ top: r.top + scrollY + r.height / 2 - innerHeight * 0.5, behavior: "instant" }); });
  await p.waitForTimeout(600);
  await fig.getByRole("button", { name: /deegh\.nl/ }).click();
  await p.waitForTimeout(1500);
  const nav = await p.evaluate(() => {
    // schermcoördinaten: de teksten zijn geschaalde contourgroepen (B-092), getBBox() zou font-eenheden geven
    const t = [...document.querySelectorAll(".deegh-shot .shot-tekst")].slice(0, 5).map((e) => e.getBoundingClientRect()), frame = document.querySelector(".deegh-shot path").getBoundingClientRect();
    return { gaps: t.slice(1).map((b, i) => Math.round(b.x - (t[i].x + t[i].width))), over: Math.round(t[4].x + t[4].width - (frame.x + frame.width)) };
  });
  check(`deegh-eindbeeld op ${w}px: menu zonder overlap, binnen het kader`, nav.gaps.every((g) => g >= 4) && nav.over < 0, `ruimtes ${nav.gaps.join(",")} · rand ${nav.over}`);
  await ctx.close();
}

// 6e · merkscheiding (B-092): de Deegh-producten in het eindbeeld zijn contouren, geen paginatekst van Denckh
for (const path of ["", "projecten/", "projecten/deegh/"]) {
  const { p, ctx } = await page(browser, { path });
  const tekst = await p.evaluate(() => document.body.textContent);
  check(`merkscheiding /${path}: geen Deegh-productnamen in de paginatekst`, !/pizzabollen|Deegh Gezin|Deegh Voorraad|Pizza-avond/.test(tekst) && (await p.locator(".deegh-shot text").count()) === 0 && (await p.locator(".deegh-shot .shot-tekst").count()) === 12);
  await ctx.close();
}

// 6c · logo-lab: interne proef, niet vindbaar
{
  const ctx = await browser.newContext();
  const p = await ctx.newPage();
  await p.goto(new URL("logo-lab/", BASE).href, { waitUntil: "networkidle" });
  check("logo-lab: noindex", /noindex/.test((await p.locator('meta[name="robots"]').getAttribute("content")) ?? ""));
  check("logo-lab: vijf merkproeven en de favicon-vergelijking", (await p.locator(".lab__row:not(.lab__row--old)").count()) === 5 && (await p.locator('img[src="/favicon-krul.svg"]').count()) === 4);
  const sitemap = await (await p.request.get(new URL("sitemap.xml", BASE).href)).text();
  check("logo-lab: niet in de sitemap", !sitemap.includes("logo-lab"));
  await ctx.close();
}

// 7 · prijzen op de homepage: een lijn van €45 via €125 naar €295, geen prijskaarten
{
  const { p, ctx, errors } = await page(browser);
  const block = p.locator("#prijzen");
  check("prijsblok: kop en intro", ((await block.locator("h2").textContent()) ?? "") === "Wat kost zoiets?" && /Een eerste gesprek kost niets\./.test((await block.locator(".prices__head p").textContent()) ?? ""));
  const stops = await block.locator(".pl__stop").evaluateAll((els) => els.map((e) => ({ label: e.querySelector(".pl__label")?.textContent, price: e.querySelector(".pl__price")?.textContent?.replace(/\s+/g, " ").trim() })));
  check("prijsblok: drie haltes in de goede volgorde", stops.map((s) => s.label).join(",") === "Kennismaken,Samen uitwerken,Echt maken", stops.map((s) => s.label).join(","));
  check("prijsblok: gratis kennismaken, €45, vanaf €295 excl. btw", stops.map((s) => s.price).join(" | ") === "gratis circa 20 minuten | €45 excl. btw · €54,45 incl. · 60 minuten | vanaf €295 excl. btw · €356,95 incl.", stops.map((s) => s.price).join(" | "));
  const home = (await p.locator("main").textContent()) ?? "";
  check("positionering: eerste gesprek gratis, bestaande oplossing kan, geen verkooptaal", /het eerste gesprek is gratis/.test(home) && /Soms bestaat de oplossing al/.test(home) && !/Bekijk wat je kunt aanvragen|particulieren, zelfstandigen en kleine bedrijven/.test(home));
  check("werkwijze: Vertel, Samen denken, Vorm geven", (await p.locator(".werkwijze h3").allTextContents()).map((t) => t.replace(/^\d/, "")).join(",") === "Vertel,Samen denken,Vorm geven");
  check("prijsblok: €45 wordt verrekend bij een opdracht vanaf €295", /Wordt het daarna een opdracht vanaf €295\? Dan verreken ik die €45\./.test((await block.locator(".pl__note").textContent()) ?? ""));
  check("prijsblok: links naar /prijzen/ en contact", (await block.getByRole("link", { name: "Bekijk de richtprijzen" }).getAttribute("href")) === "/prijzen/" && (await block.getByRole("link", { name: "Vertel je idee" }).getAttribute("href")) === "#contact");
  const line = block.locator(".pl__line path");
  await block.evaluate((el) => scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight * 1.2, behavior: "instant" }));
  await p.waitForTimeout(400);
  const before = Number(await line.evaluate((e) => getComputedStyle(e).strokeDashoffset.replace("px", "")));
  await p.locator(".pl").evaluate((el) => { const r = el.getBoundingClientRect(); scrollTo({ top: r.top + scrollY + r.height / 2 - innerHeight * 0.35, behavior: "instant" }); });
  await p.waitForTimeout(600);
  const after = Number(await line.evaluate((e) => getComputedStyle(e).strokeDashoffset.replace("px", "")));
  check("prijsblok: de lijn tekent zich bij het scrollen", before > 0.9 && after < 0.05, `${before.toFixed(2)} → ${after.toFixed(2)}`);
  check("prijsblok: alle drie haltes bereikt", (await block.locator(".pl__stop.is-reached").count()) === 3);
  await p.locator("#prijzen-titel").evaluate((el) => { el.tabIndex = -1; el.focus(); });
  await p.keyboard.press("Tab");
  check("prijsblok: toetsenbord gaat direct naar de richtprijzen", ((await p.evaluate(() => document.activeElement?.textContent)) ?? "") === "Bekijk de richtprijzen");
  const achter = await p.request.get(new URL("downloads/denckh-achter-denckh.pdf", BASE).href);
  check("achter Denckh: pdf-link bij het portret en bestand wordt geleverd", (await p.locator('.small a[href="/downloads/denckh-achter-denckh.pdf"]').count()) === 1 && achter.ok() && (await achter.body()).subarray(0, 5).toString() === "%PDF-");
  check("footer: link naar prijzen", (await p.locator(".site-footer a[href='/prijzen/']").count()) === 1);
  check("prijsblok: geen console-errors", errors.length === 0, errors.join(" | "));
  await ctx.close();
}

// 7b · reduced motion: de prijslijn staat er meteen helemaal
{
  const { p, ctx } = await page(browser, { reduced: true });
  await p.locator("#prijzen").scrollIntoViewIfNeeded();
  await p.waitForTimeout(300);
  const off = Number(await p.locator("#prijzen .pl__line path").evaluate((e) => getComputedStyle(e).strokeDashoffset.replace("px", "")));
  check("reduced motion: prijslijn meteen getekend", off === 0 && (await p.locator("#prijzen .pl__stop.is-reached").count()) === 3, String(off));
  await ctx.close();
}

const dotOffset = (p) => p.evaluate(() => { const n = document.querySelector(".fp__row.is-on .fp__name").getBoundingClientRect(), d = document.querySelector(".fp__dot").getBoundingClientRect(); return Math.round(Math.abs(n.top + n.height / 2 - (d.top + d.height / 2))); });

// 8 · /prijzen/: richtprijzen per vorm
{
  const prices = { "Visual / eerste vorm": 125, "Presentatie": 195, "Prototype": 295, "Spel / spelconcept": 295, "Website": 295, "Interactieve uitleg / tool": 395, "Interactieve demo": 495, "Uitgebreidere website": 495, "Webshop": 595, "Uitgebreidere webshop": 795, "Iets zonder naam": 95 };
  const { p, ctx, errors } = await page(browser, { path: "prijzen/" });
  check("prijzen: titel en beschrijving", (await p.title()) === "Prijzen: wat kost een website, app of tool? · Denckh" && /€45/.test((await p.locator('meta[name="description"]').getAttribute("content")) ?? ""), await p.title());
  check("prijzen: canonical", (await p.locator('link[rel="canonical"]').getAttribute("href")) === "https://denckh.nl/prijzen/");
  check("prijzen: kop", ((await p.locator("h1").textContent()) ?? "") === "Wat kan een idee kosten?");
  const rows = await p.locator(".fp__row").evaluateAll((els) => els.map((e) => ({ name: e.querySelector(".fp__name")?.textContent, price: e.querySelector(".fp__price")?.textContent?.replace(/\s+/g, " ").trim(), domain: !!e.querySelector(".fp__domain"), aside: e.querySelector(".fp__aside")?.textContent ?? "" })));
  const wrong = rows.filter((r) => r.price !== `vanaf €${prices[r.name]}`);
  check("prijzen: elf vormen met de juiste vanafprijs", rows.length === 11 && wrong.length === 0, wrong.map((r) => `${r.name}: ${r.price}`).join(", ") || `${rows.length} rijen`);
  check("prijzen: vermelding excl. btw (zakelijk) en incl. btw (particulier)", /exclusief btw voor zakelijk, met het bedrag inclusief 21% btw voor particulieren/.test(await p.locator("#vormen-titel + p").textContent() ?? ""));
  const incl = await p.locator(".fp__row").evaluateAll((els) => els.map((e) => [e.querySelector(".fp__price")?.textContent?.match(/€(\d+)/)?.[1], e.querySelector(".fp__incl")?.textContent ?? ""]));
  const inclWrong = incl.filter(([ex, t]) => !t.includes(`€${(Math.round(Number(ex) * 121) / 100).toFixed(2).replace(".", ",")} incl. btw`));
  check("prijzen: bij elke vorm ook het bedrag incl. 21% btw", incl.length === 11 && inclWrong.length === 0, inclWrong.map(([ex, t]) => `${ex}: ${t}`).join(", "));
  check("prijzen: domeinnaam bij alle websites en webshops", rows.filter((r) => r.domain).map((r) => r.name).join(",") === "Website,Uitgebreidere website,Webshop,Uitgebreidere webshop");
  check("prijzen: domeinnaam tot maximaal €20 excl. btw", /eerste jaar inbegrepen, tot maximaal €20 excl\. btw \(€24,20 incl\.\)\./.test((await p.locator(".fp__domain").first().textContent()) ?? ""));
  check("prijzen: €95 is anders dan Even Denckh", /Anders dan Even Denckh/.test(rows.find((r) => r.name === "Iets zonder naam")?.aside ?? ""));
  const start = await p.locator(".pl__stop").evaluateAll((els) => els.map((e) => `${e.querySelector(".pl__label")?.textContent}: ${e.querySelector(".pl__price")?.textContent?.replace(/\s+/g, " ").trim()}`));
  check("prijzen: kennismaken, Even Denckh, project", start.join(" | ") === "Kennismaken: gratis circa 20 minuten | Even Denckh: €45 excl. btw · €54,45 incl. · 60 minuten | Project: vaste prijs vooraf afgesproken", start.join(" | "));
  const body = (await p.locator("main").textContent()) ?? "";
  check("prijzen: meerwerk na overleg, geen uurtarief op de site", /Iets extra nodig\?/.test(body) && /Je hoort vooraf wat het extra kost\./.test(body) && !/per uur/.test(body));
  check("prijzen: maatschappelijke initiatieven per idee, geen vaste korting", (await p.locator("#maatschappelijk h2").textContent()) === "Vereniging of vrijwilligers?" && /per idee vooraf af/.test(body) && /een vaste korting is het niet/.test(body));
  check("prijzen: webadres op eigen naam, hosting niet standaard", /komt op jouw naam/.test(body) && /Hosting zit er niet standaard bij\./.test(body));
  check("prijzen: standaard en niet standaard", (await p.locator(".scope-list--in li").count()) === 6 && (await p.locator("#niet-titel + ul li").count()) === 12);
  const pdf = fs.existsSync(new URL("../public/downloads/denckh-prijslijst.pdf", import.meta.url));
  check("prijzen: pdf-link alleen als het bestand er is", (await p.getByRole("link", { name: "Download de prijslijst" }).count()) === (pdf ? 1 : 0), pdf ? "pdf aanwezig" : "nog geen pdf");
  if (pdf) {
    const res = await p.request.get(new URL("downloads/denckh-prijslijst.pdf", BASE).href);
    const body = await res.body();
    check("prijslijst: pdf wordt echt geleverd", res.ok() && body.subarray(0, 5).toString() === "%PDF-" && body.length < 1024 * 1024, `${res.status()} · ${Math.round(body.length / 1024)} KB`);
    const hash = crypto.createHash("sha256").update(fs.readFileSync(new URL("../src/lib/prices.ts", import.meta.url))).digest("hex");
    check("prijslijst: gemaakt uit de huidige prijzen (anders: npm run prijslijst)", fs.readFileSync(new URL("../scripts/prijslijst.bron.txt", import.meta.url), "utf8").startsWith(hash));
  }
  check("prijzen: vertel je idee naar contact", (await p.getByRole("link", { name: "Vertel je idee" }).getAttribute("href")) === "/#contact");
  check("prijzen: geen gedachtestreepjes en geen 'wij'", !/[—–]/.test(body) && !/\b(wij|ons|onze)\b/i.test(body));
  await p.locator(".fp__row", { has: p.locator(".fp__name", { hasText: /^Webshop$/ }) }).hover();
  await p.waitForTimeout(900);
  await p.waitForTimeout(700); // laatste detail: 420 ms + 40 ms per detail + 500 ms tekenen
  const partial = await p.locator(".fp__details path").evaluateAll((els) => els.filter((e) => { const c = getComputedStyle(e), da = parseFloat(c.strokeDasharray) || Infinity; return da < e.getTotalLength() - 0.5 || parseFloat(c.strokeDashoffset) !== 0; }).length);
  check("prijzen: de vorm wordt helemaal getekend", partial === 0, `${partial} onvolledig`);
  check("prijzen: punt op de rail staat bij de aangewezen rij", (await dotOffset(p)) <= 2, `${await dotOffset(p)}px`);
  check("prijzen: aanwijzen geeft de lijn de vorm van die rij", /Webshop/.test((await p.locator(".fp__row.is-on .fp__name").textContent()) ?? "") && /vanaf €595/.test((await p.locator(".fp__now").textContent()) ?? "") && (await p.locator(".fp__details path").count()) > 0);
  const sitemap = await (await p.request.get(new URL("sitemap.xml", BASE).href)).text();
  check("prijzen: in de sitemap", sitemap.includes("https://denckh.nl/prijzen/"));
  check("prijzen: geen console-errors", errors.length === 0, errors.join(" | "));
  await ctx.close();
}

// 8b · /prijzen/ op mobiel: de vaste figuur volgt de rij waar je leest
{
  const { p, ctx, errors } = await page(browser, { width: 390, height: 844, mobile: true, path: "prijzen/" });
  const row = p.locator(".fp__row").nth(8);
  await row.evaluate((el) => scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight * 0.4, behavior: "instant" }));
  await p.waitForTimeout(900);
  const on = (await p.locator(".fp__row.is-on .fp__name").textContent()) ?? "";
  const now = (await p.locator(".fp__now span").first().textContent()) ?? "";
  const fig = await p.locator(".fp__figure").boundingBox();
  check("prijzen mobiel: punt op de rail staat bij die rij", (await dotOffset(p)) <= 2, `${await dotOffset(p)}px`);
  check("prijzen mobiel: figuur blijft staan en toont de rij waar je leest", on === now && fig.y >= 0 && fig.y < 120, `${on} / ${now} · y ${Math.round(fig.y)}`);
  await p.locator(".fp__row").nth(8).locator(".fp__text").tap();
  await p.locator(".fp__row").nth(2).evaluate((el) => scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight * 0.4, behavior: "instant" }));
  await p.waitForTimeout(900);
  check("prijzen mobiel: een tik zet geen rij vast, scrollen blijft leidend", ((await p.locator(".fp__row.is-on .fp__name").textContent()) ?? "") !== on, (await p.locator(".fp__row.is-on .fp__name").textContent()) ?? "");
  check("prijzen mobiel: geen console-errors", errors.length === 0, errors.join(" | "));
  await ctx.close();
}

// 8c · /prijzen/: alle prijzen rechts uitgelijnd, ook bij een lange naam op een smal scherm
for (const [w, h, mobile] of [[320, 700, true], [390, 844, true], [1440, 900, false]]) {
  const { p, ctx } = await page(browser, { width: w, height: h, mobile, path: "prijzen/" });
  const rights = await p.locator(".fp__price").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().right)));
  const firstLine = await p.locator(".fp__row").evaluateAll((rows) => rows.every((r) => Math.abs(r.querySelector(".fp__price").getBoundingClientRect().top - r.querySelector(".fp__name").getBoundingClientRect().top) < 14));
  check(`prijzen op ${w}px: alle prijzen rechts, op de eerste regel`, new Set(rights).size === 1 && firstLine, `${[...new Set(rights)].join(",")}${firstLine ? "" : " · prijs onder de naam"}`);
  await ctx.close();
}

// 8d · LYEV.: projectkaart wordt een telefoon met een echte schermafbeelding; links en projectpagina
for (const [w, h, mobile] of [[390, 844, true], [1440, 900, false]]) {
  const { p, ctx, errors } = await page(browser, { width: w, height: h, mobile, path: "projecten/" });
  const card = p.locator(".case--lyev");
  check(`lyev op ${w}px: kaart met titel en ondertitel`, (await card.locator("h3").textContent()) === "LYEV." && (await card.locator(".case__lead").textContent()) === "Een webshop vol sparkle.");
  check(`lyev op ${w}px: link naar lyev.nl`, (await card.getByRole("link", { name: "lyev.nl" }).getAttribute("href")) === "https://lyev.nl");
  check(`lyev op ${w}px: link naar de projectpagina`, (await card.getByRole("link", { name: "Bekijk het project" }).getAttribute("href")) === "/projecten/lyev/");
  const fig = card.locator(".construct");
  const box = await fig.evaluate((el) => { const r = el.getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; });
  await p.evaluate(({ top }) => scrollTo({ top: top - 20, behavior: "instant" }), box);
  await p.waitForTimeout(600);
  // op een telefoon tikken (geen muis die na het verspringen van de stappenregel een andere stap aanwijst)
  const kies = (name) => (mobile ? fig.getByRole("button", { name }).tap() : fig.getByRole("button", { name }).click());
  await kies("een strasssteentje");
  await p.waitForFunction(() => document.querySelector(".case--lyev [aria-current=step]")?.textContent === "een strasssteentje", null, { timeout: 4000 }).catch(() => {});
  check(`lyev op ${w}px: stap strasssteentje is klikbaar`, (await fig.getByRole("button", { name: "een strasssteentje" }).getAttribute("aria-current")) === "step");
  await kies("lyev.nl op de telefoon");
  await p.waitForFunction(() => Number(getComputedStyle(document.querySelector(".case--lyev .construct__final")).opacity) > 0.9, null, { timeout: 5000 }).catch(() => {});
  const shot = fig.locator('.lyev-shot image[href="/images/projecten/lyev-home.webp"]');
  const loaded = await p.evaluate(async () => { const r = await fetch("/images/projecten/lyev-home.webp"); return r.ok && (r.headers.get("content-type") ?? "").includes("webp"); });
  const finalOpacity = Number(await fig.locator(".construct__final").evaluate((e) => getComputedStyle(e).opacity));
  const current = await fig.locator("[aria-current=step]").textContent();
  check(`lyev op ${w}px: echte schermafbeelding in beeld`, (await shot.count()) === 1 && finalOpacity > 0.9 && loaded, `opacity ${finalOpacity}, stap ${current}, geladen ${loaded}`);
  check(`lyev op ${w}px: geen console-errors`, errors.length === 0, errors.join(" | "));
  await ctx.close();
}
{
  const { p, ctx, errors } = await page(browser, { width: 390, height: 844, mobile: true, path: "projecten/lyev/" });
  check("lyev-pagina: titel, vier delen en link naar lyev.nl", (await p.locator("h1").textContent()).includes("Een webshop vol sparkle.") && (await p.locator(".case-page__parts h2").allTextContents()).join(",") === "De vraag,De oplossing,Achter de schermen,Het resultaat" && (await p.getByRole("link", { name: "Bekijk lyev.nl →" }).getAttribute("href")) === "https://lyev.nl");
  // Beelden laden lui: eerst elk beeld in beeld brengen en op het laden wachten (O-38: het derde stond onder de vouw).
  const shots = p.locator(".case-page__shots img");
  for (let n = 0; n < (await shots.count()); n++) {
    await shots.nth(n).scrollIntoViewIfNeeded();
    await shots.nth(n).evaluate((i) => (i.complete && i.naturalWidth > 0) || new Promise((r) => { i.addEventListener("load", r, { once: true }); i.addEventListener("error", r, { once: true }); setTimeout(r, 8000); }));
  }
  const imgs = await shots.evaluateAll((els) => els.map((i) => i.complete && i.naturalWidth > 0 && i.alt.length > 20));
  check("lyev-pagina: drie geladen schermen met alt-tekst", imgs.length === 3 && imgs.every(Boolean), String(imgs));
  check("lyev-pagina: geen console-errors", errors.length === 0, errors.join(" | "));
  const sitemap = await (await p.request.get(new URL("sitemap.xml", BASE).href)).text();
  check("lyev-pagina: in de sitemap", sitemap.includes("https://denckh.nl/projecten/lyev/"));
  await ctx.close();
}
{
  // reduced motion: geen scrollanimatie; via de laatste stap staat het eindbeeld er meteen, zonder zweef bij aanwijzen
  const { p, ctx, errors } = await page(browser, { width: 1440, height: 900, reduced: true, path: "projecten/" });
  const fig = p.locator(".case--lyev .construct");
  const box = await fig.evaluate((el) => { const r = el.getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; });
  await p.evaluate(({ top, h }) => scrollTo(0, top + h / 2 - innerHeight * 0.2), box);
  await fig.getByRole("button", { name: "lyev.nl op de telefoon" }).click();
  await p.waitForTimeout(150);
  await fig.locator("svg").hover();
  await p.waitForTimeout(700);
  const t = await fig.locator(".lyev-shot").evaluate((e) => getComputedStyle(e).transform);
  check("lyev, reduced motion: eindbeeld direct zichtbaar, geen beweging", Number(await fig.locator(".construct__final").evaluate((e) => getComputedStyle(e).opacity)) > 0.9 && (t === "none" || t === "matrix(1, 0, 0, 1, 0, 0)") && errors.length === 0, t);
  await ctx.close();
}

// 8e · reduced motion: de knop naar alle projecten staat stil
{
  const { p, ctx } = await page(browser, { width: 1440, height: 900, reduced: true });
  const all = p.locator(".all-link");
  await all.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await p.waitForTimeout(400);
  const d0 = await all.locator(".all-link__line").getAttribute("d");
  await p.waitForTimeout(2200);
  check("knop alle projecten, reduced motion: stilstaand, met 'en nog 11 projecten'", d0 === (await all.locator(".all-link__line").getAttribute("d")) && (await all.locator(".all-link__now").textContent()) === "en nog 11 projecten");
  await ctx.close();
}

// 8f · nieuwe projectpagina's (B-103): kop, beelden, zelf proberen, sitemap
for (const [path, kop, live] of [["projecten/raadkoord/", "Samen muziek raden,één lied tegelijk.", "https://raadkoord.nl/speel"], ["projecten/bijbelreis/", "Op reis door de Bijbel,met de kaart erbij.", "https://bijbelreis.nl"], ["projecten/ter-plaatse/", "Jij beslistter plaatse.", "https://speelterplaatse.nl/spelen"]]) {
  const { p, ctx, errors } = await page(browser, { width: 390, height: 844, mobile: true, path });
  check(`${path}: kop`, (await p.locator("h1").textContent()) === kop, await p.locator("h1").textContent());
  check(`${path}: drie echte beelden met alt-tekst`, (await p.locator(".case-page__shots img[alt]:not([alt=''])").count()) === 3);
  check(`${path}: zelf proberen linkt naar de werkende versie`, (await p.locator(".case-page__try a").getAttribute("href")) === live);
  const sitemap = await (await p.request.get(new URL("sitemap.xml", BASE).href)).text();
  check(`${path}: in de sitemap`, sitemap.includes(`https://denckh.nl/${path}`));
  check(`${path}: geen console-errors`, errors.length === 0, errors.join(" | "));
  await ctx.close();
}
// 8g · App Store-links uit de catalogus (gecontroleerd 08-12-2026): op de drie app-pagina's en op de portfoliokaarten
{
  const { p, ctx } = await page(browser, { width: 1280, height: 800, path: "projecten/" });
  const kaart = await p.locator(".pf-card a[href^='https://apps.apple.com/nl/app/']").evaluateAll((l) => l.map((a) => a.getAttribute("href")).sort());
  check("portfolio: drie App Store-links", kaart.length === 3 && /okkie-darttrainer\/id6829301399$/.test(kaart[1]) && /raadkoord-muziekspel\/id6831969106$/.test(kaart[2]) && /bijbelreis\/id6835958573$/.test(kaart[0]), kaart.join(" "));
  const eerste = p.locator(".pf-card img").first();
  check("portfolio: kaartbeeld met kleinere variant (srcset)", /-720\.webp 720w/.test((await eerste.getAttribute("srcset")) ?? ""));
  check("portfolio: kleinere variant bestaat", (await p.request.get(new URL("images/projecten/raadkoord-home-720.webp", BASE).href)).status() === 200);
  for (const pad of ["projecten/okkie/", "projecten/raadkoord/", "projecten/bijbelreis/"]) {
    await p.goto(new URL(pad, BASE).href);
    check(`${pad}: App Store-link in de kop`, (await p.locator(".case-page__header a[href^='https://apps.apple.com/nl/app/']").count()) === 1);
  }
  await ctx.close();
}

// 9 · geen horizontale overflow
for (const path of ["", "projecten/", "diensten/", "prijzen/", "projecten/lyev/", "projecten/raadkoord/", "projecten/ter-plaatse/"]) for (const width of [320, 390, 768, 1024, 1440]) {
  const { p, ctx } = await page(browser, { width, height: 800, mobile: width < 500, path });
  const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  check(`geen horizontale overflow op ${width}px${path ? ` (/${path})` : ""}`, ov <= 0, `${ov}px`);
  await ctx.close();
}

// 10 · interne links: elke link op elke pagina leidt naar een bestaande pagina, bestand of anker
{
  const { p, ctx } = await page(browser);
  const pages = ["", "projecten/", "diensten/", "prijzen/", "privacy/", "projecten/deegh/", "projecten/kerckh/", "projecten/lyev/", "projecten/okkie/", "projecten/raadkoord/", "projecten/bijbelreis/", "projecten/ter-plaatse/", "ouderhulp/", "preekhulp/"];
  const broken = [];
  const seen = new Set();
  for (const path of pages) {
    await p.goto(new URL(path, BASE).href, { waitUntil: "domcontentloaded" });
    const links = await p.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")));
    for (const href of links) {
      if (/^(https?:|mailto:)/.test(href)) continue;
      const url = new URL(href, new URL(path, BASE));
      const key = url.pathname + url.hash;
      if (seen.has(key)) continue;
      seen.add(key);
      const res = await p.request.get(url.origin + url.pathname);
      let ok = res.ok();
      if (ok && url.hash) {
        const html = await res.text();
        ok = html.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`);
      }
      if (!ok) broken.push(`/${path} → ${href}`);
    }
  }
  check(`interne links: ${seen.size} doelen, allemaal bereikbaar`, broken.length === 0, broken.join(" | "));
  await ctx.close();
}

// Ouderhulp. productpagina (B-096)
{
  const ext = (e) => !/ERR_TUNNEL|ERR_NAME|ERR_INTERNET|dashboard\.denckh\.nl/.test(e); // bezoekersteller is extern
  for (const width of [320, 390, 1440]) {
    const { p, ctx, errors } = await page(browser, { width, height: 900, mobile: width < 800, path: "ouderhulp/" });
    const over = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    check(`ouderhulp ${width}px: geen horizontale overloop`, !over);
    check(`ouderhulp ${width}px: geen consolefouten`, errors.filter(ext).length === 0, errors.filter(ext).join(" | "));
    if (width === 390) {
      await p.evaluate(() => { document.documentElement.style.fontSize = "200%"; });
      await p.waitForTimeout(200);
      check("ouderhulp: 200% tekst zonder horizontale overloop", await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
    }
    await ctx.close();
  }
  const { p, ctx } = await page(browser, { path: "ouderhulp/" });
  check("ouderhulp: eigen titel", /^Ouderhulp\. · /.test(await p.title()));
  check("ouderhulp: canonical", (await p.locator('link[rel="canonical"]').getAttribute("href")) === "https://denckh.nl/ouderhulp/");
  const og = await p.locator('meta[property="og:image"]').getAttribute("content");
  check("ouderhulp: eigen deelbeeld bestaat", /og-ouderhulp\.png$/.test(og ?? "") && (await p.request.get(new URL("/images/ouderhulp/og-ouderhulp.png", BASE).href)).ok());
  check("ouderhulp: één h1", (await p.locator("h1").count()) === 1);
  check("ouderhulp: makervermelding met officiële signatuur", (await p.locator('.oh-by img[src="/brand/denckh-logo-signature.svg"]').count()) === 1);
  const mail = await p.locator(".oh-hero a.ink-button").getAttribute("href");
  check("ouderhulp: hoofdactie opent een mail met onderwerp", /^mailto:[^?]+@denckh\.nl\?subject=Ouderhulp/.test(mail ?? ""), mail ?? "");
  check("ouderhulp: geen formulier dat niets verstuurt", (await p.locator("form").count()) === 0);
  const html = await p.content();
  check("ouderhulp: geen schooladres, testomgeving of toegangscode", !/\.ouderhulp\.denckh\.nl|onrender|example\.test|toegangscode:/i.test(html.replace(/Toegangscodes staan nooit op deze site/, "")));
  check("ouderhulp: geen prijzen genoemd", !/€\s?\d/.test(await p.locator("main").innerText()));
  const imgs = await p.locator("main img").evaluateAll((els) => els.filter((e) => !e.getAttribute("alt")).length);
  check("ouderhulp: alle beelden hebben een beschrijving", imgs === 0);
  // rolwissel met het toetsenbord
  const tab = p.getByRole("tab", { name: "Leerkrachten" });
  await tab.focus(); await p.keyboard.press("ArrowRight");
  check("ouderhulp: rolwissel met pijltjestoets", (await p.getByRole("tab", { name: "Schoolbeheerder" }).getAttribute("aria-selected")) === "true" && (await p.locator("#oh-paneel-beheerder").isVisible()));
  await p.keyboard.press("End");
  check("ouderhulp: End kiest de laatste rol", (await p.getByRole("tab", { name: "Ouders" }).getAttribute("aria-selected")) === "true");
  // route: speelt één keer af en stopt bij stap 4; een stap kiezen kan altijd
  await p.locator("#werking").scrollIntoViewIfNeeded(); await p.waitForTimeout(5600);
  check("ouderhulp: route loopt eenmalig door tot de laatste stap", (await p.locator('.oh-route__step button[aria-current="step"]').innerText()).includes("School"));
  await p.locator(".oh-route__step button").nth(1).click();
  check("ouderhulp: stap kiezen toont het voorbeeld", /Beheerder bundelt/.test(await p.locator(".oh-route__panel").innerText()));
  await p.waitForTimeout(1800);
  check("ouderhulp: na kiezen loopt de route niet verder", (await p.locator('.oh-route__step button[aria-current="step"]').innerText()).includes("Beheerder"));
  await ctx.close();
  // met reduced motion: geen automatische voortgang
  { const { p, ctx } = await page(browser, { reduced: true, path: "ouderhulp/" });
    await p.locator("#werking").scrollIntoViewIfNeeded(); await p.waitForTimeout(2000);
    check("ouderhulp reduced motion: route blijft op stap 1", (await p.locator('.oh-route__step button[aria-current="step"]').innerText()).includes("Leerkracht"));
    await ctx.close(); }
  // zonder JavaScript: alle inhoud leesbaar
  { const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 900 } }); const p = await ctx.newPage();
    await p.goto(new URL("ouderhulp/", BASE).href);
    const text = await p.locator("main").innerText();
    check("ouderhulp zonder JavaScript: vier stappen met uitleg", ["maakt een hulpvraag", "bundelt in een ouderhulplijst", "geven beschikbaarheid op", "maakt en bevestigt de indeling"].every((t) => text.includes(t)) && text.includes("Reacties en tekorten per dienst"));
    check("ouderhulp zonder JavaScript: drie rollen", ["Leerkrachten", "Schoolbeheerder", "Ouders"].every((t) => text.includes(t)) && text.includes("Eén begrijpelijk overzicht vóór het indienen."));
    check("ouderhulp zonder JavaScript: veelgestelde vragen aanwezig", (await p.locator(".oh-faq details").count()) === 8);
    await ctx.close(); }
}

// Preekhulp. productpagina (B-098)
{
  const ext = (e) => !/ERR_TUNNEL|ERR_NAME|ERR_INTERNET|dashboard\.denckh\.nl/.test(e);
  for (const width of [320, 390, 1440]) {
    const { p, ctx, errors } = await page(browser, { width, height: 900, mobile: width < 800, path: "preekhulp/" });
    check(`preekhulp ${width}px: geen horizontale overloop`, !(await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)));
    check(`preekhulp ${width}px: geen consolefouten`, errors.filter(ext).length === 0, errors.filter(ext).join(" | "));
    if (width === 390) {
      await p.evaluate(() => { document.documentElement.style.fontSize = "200%"; });
      await p.waitForTimeout(200);
      check("preekhulp: 200% tekst zonder horizontale overloop", await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
    }
    await ctx.close();
  }
  const { p, ctx } = await page(browser, { path: "preekhulp/" });
  check("preekhulp: eigen titel", /^Preekhulp\. · /.test(await p.title()));
  check("preekhulp: canonical", (await p.locator('link[rel="canonical"]').getAttribute("href")) === "https://denckh.nl/preekhulp/");
  check("preekhulp: één h1", (await p.locator("h1").count()) === 1);
  check("preekhulp: makervermelding met officiële signatuur", (await p.locator('.oh-by img[src="/brand/denckh-logo-signature.svg"]').count()) === 1);
  const mail = await p.locator(".oh-hero a[href^=\"mailto:\"]").getAttribute("href");
  check("preekhulp: proefronde opent een mail met onderwerp", /^mailto:[^?]+@denckh\.nl\?subject=Preekhulp/.test(mail ?? ""), mail ?? "");
  check("preekhulp: hoofdactie is zelf proberen", (await p.locator('.oh-hero .ink-button').getAttribute("href")) === "/preekhulp/probeer/");
  check("preekhulp: geen formulier dat niets verstuurt", (await p.locator("form").count()) === 0);
  const tekst = await p.locator("main").innerText();
  check("preekhulp: geen prijzen genoemd", !/€\s?\d/.test(tekst));
  check("preekhulp: geen beschermde vertaling als inhoud aangeprezen", !/HSV[^,.]*bevat|NBV21 zit erin/i.test(tekst));
  check("preekhulp: proefronde eerlijk benoemd", tekst.includes("In de proefronde") && tekst.includes("Werkt en getest"));
  check("preekhulp: alle beelden hebben een beschrijving", (await p.locator("main img:not([alt]), main img[alt='']").count()) === 0);
  const beelden = await p.locator("main img").evaluateAll((els) => els.map((e) => e.getAttribute("src") ?? ""));
  let kapot = 0;
  for (const src of beelden) { const u = new URL(src, BASE); const q = u.searchParams.get("url"); if (!(await p.request.get(q ? new URL(q, BASE).href : u.href)).ok()) kapot++; }
  check(`preekhulp: ${beelden.length} beelden bereikbaar`, kapot === 0 && beelden.length >= 5);
  await ctx.close();
  { const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 900 } }); const p = await ctx.newPage();
    await p.goto(new URL("preekhulp/", BASE).href);
    const text = await p.locator("main").innerText();
    check("preekhulp zonder JavaScript: acht stappen en veelgestelde vragen", (await p.locator(".oh-start li").count()) === 8 && (await p.locator(".oh-faq details").count()) === 6 && text.includes("Elke bewering met bewijs"));
    await ctx.close(); }
  // Preekhulp. proberen (B-101): echte, vooraf berekende uitkomsten; alles in de browser.
  for (const width of [320, 390, 820, 1440]) {
    const { p, ctx, errors } = await page(browser, { width, height: 900, mobile: width < 800, path: "preekhulp/probeer/" });
    await p.waitForSelector(".phd-vraag");
    check(`preekhulp-probeer ${width}px: geen horizontale overloop`, !(await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)));
    check(`preekhulp-probeer ${width}px: geen consolefouten`, errors.filter(ext).length === 0, errors.filter(ext).join(" | "));
    await ctx.close();
  }
  { const { p, ctx } = await page(browser, { width: 390, height: 900, mobile: true, path: "preekhulp/probeer/" });
    await p.waitForSelector(".phd-vraag");
    check("preekhulp-probeer: één h1 en canonical", (await p.locator("h1").count()) === 1 && (await p.locator('link[rel="canonical"]').getAttribute("href")) === "https://denckh.nl/preekhulp/probeer/");
    check("preekhulp-probeer: drie voorbeelden", (await p.locator(".phd-keuze__knop").count()) === 3);
    check("preekhulp-probeer: het woord demo komt niet voor", !/demo/i.test(await p.locator("main").innerText()) && !/demo/i.test(await p.title()));
    check("preekhulp-probeer: eerlijk over herkomst (zonder AI)", (await p.locator(".phd-herkomst").innerText()).includes("zonder AI"));
    await p.locator(".phd-woord").first().tap();
    check("preekhulp-probeer: grondtekstwoord opent met Strong-nummer", /[HG]\d{4}/.test(await p.locator(".phd-paneel").first().innerText()));
    await p.getByRole("tab", { name: "Verbanden" }).tap();
    await p.locator(".phd-ref").first().tap();
    check("preekhulp-probeer: bewijsstuk opent met vindplaats", (await p.locator(".phd-paneel__kop").count()) >= 1);
    await p.getByRole("tab", { name: "Wat zie ik over het hoofd?" }).tap();
    await p.locator(".phd-gedachte textarea").fill("Zo roept God ons in de doop terug naar zijn verbond, als sacrament van genade.");
    await p.getByRole("button", { name: "Controleer mijn gedachte" }).tap();
    const hoofd = await p.locator(".phd-blad").innerText();
    check("preekhulp-probeer: gedachte gecontroleerd (sacrament niet in de tekst, verbond wel)", /Begrippen uit je gedachte[\s\S]*sacrament/.test(hoofd) && !/‘verbond’/.test(hoofd));
    check("preekhulp-probeer: themasignaal belofte/doop", hoofd.includes("‘belofte’") && hoofd.includes("‘doop’"));
    await p.getByRole("radio", { name: /Lucas 15:20/ }).tap();
    await p.waitForSelector(".phd-vraag");
    await p.waitForFunction(() => document.querySelector(".phd-vraag")?.textContent?.includes("Lucas"));
    await p.getByRole("tab", { name: "Tekst en grondtaal" }).tap();
    check("preekhulp-probeer: wisselen naar Lucas 15:20 (Grieks)", (await p.locator(".phd-woord").count()) > 10);
    check("preekhulp-probeer: sitemap bevat de pagina", (await (await p.request.get(new URL("sitemap.xml", BASE).href)).text()).includes("/preekhulp/probeer/"));
    await ctx.close(); }
  { const { p, ctx } = await page(browser, { path: "" });
    check("footer linkt naar Preekhulp.", (await p.locator('.site-footer a[href="/preekhulp/"]').count()) === 1);
    await ctx.close(); }
}

await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} controles geslaagd`);
process.exit(failed.length ? 1 : 0);
