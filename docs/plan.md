# Plugga: the approved plan (Phase 0, approved 2026-11-16)

This is the plan the user approved before Phase 1, plus what was found after approval. It is kept in the repo so that a Claude session on another computer has the same starting point. BUILD.md stays the build script; this file records the decisions made under it.

## Decisions

- **Tooling:** Node.js LTS (v26 on the school PC; v24 or later works), Vite 8 + TypeScript 6 + `vite-plugin-singlefile`, and Playwright 1.64 with Chromium, Firefox and WebKit.
- **`GITHUB_REPO = linuswahlgren/plugga-biologi2`.** The permanent address is https://linuswahlgren.github.io/plugga-biologi2/. Vite uses `base: './'`.
  - **Nothing is pushed before Phase 5 without asking the user first.** The user signs in to GitHub themselves.
  - Commit identity: `linuswahlgren <linuswahlgren@users.noreply.github.com>`, set in the local repo config only.
- **`TEACHER`** is blank and not shown.
- **Glossary:** every concept-list term with its theme (about 110), plus the lesson terms the list lacks. Those are diffusion, osmos, semipermeabel, aquaporin, koncentrationsgradient, hypo-/iso-/hyperton, turgor, plasmolys and kladogram. They carry `Term.extra: true`, which shows as "Utöver begreppslistan".
- **Additive schema fields:** `Term.extra`, `Exam.lectures` (the "Genomgångar" list) and `Exam.themes` (the concept-list themes in order).
- **One additive text mark:** `+> text` gives a "Kompletterande" box inside a lesson.
- **Source lines** cite the **original** lesson decks' slide numbers. The summary deck "Biologi nivå 2" often cites the wrong slides; for example it gives photosystems as "del 2 bild 6–8" when they are bild 8–10.
- **The summary deck adds unmarked facts** that are not in the lessons: blue/red light absorption, ribulosbisfosfat, trakeider vs kärl in deciduous trees, penicillin, the Brundtland attribution, and the Arctic food chain. Use them only where a concept term or study question needs them, and then with `supplement: true`.
- **Seed ploidy:** Del 3 bild 7 says "Frö utvecklas (2n)". Plugga writes "grodden (embryot) är diploid, frövitan triploid (3n)" and notes this on "Om materialet".
- **Planetära gränser and antropocen:** verify on the web in Phase 3 before use (BUILD §8.5).

## Planned counts per part

Sources are the original deck slides. Quiz levels are about 50 % E / 35 % C / 15 % A.

| Id | Title | Lessons (source) | Cards | Quiz (E/C/A) | Practice | Key points | Study questions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| d1 | Växtcellen och transport över membran | 5: växtcell vs djurcell (Intro 5–6; plastider*) · cellmembranet och fosfolipider (7–11) · diffusion och koncentrationsgradient (12–16) · osmos och aquaporiner (15, 17–18) · turgor och plasmolys (19–20; Del 1 2–3) | 20 | 16 (8/6/2) | 7: label cell, order (vatten in → turgor), 2 self, 2 text, number (isoton 0,9 %) | 6 | 1 |
| d2 | Växtens vävnader och transport | 5: vävnadstyper och organ (Del 1 4–5) · cellvägg, meristem, kambium, årsringar (6–7, 10) · xylem och rottryck (8–12) · övervattning, transpiration, vattenpelaren (13–18) · floem, tryckströmsteorin, ringbarkning (19–20; Del 2 2–3) | 24 | 20 (10/7/3) | 9: label blad, order rottrycket, order tryckströmsteorin, 2 self, 4 text | 8 | 2, 4, 5, 6, 7 |
| d3 | Fotosyntesen | 5: kloroplasten och de två stegen (Del 2 5–6) · PS II, elektrontransportkedjan, PS I (7–10, 15) · ATP-syntas och samspelet (11, 14–15) · Calvincykeln och rubisco (12–14; cellandning*) · C3, C4 och CAM (17–22) | 25 | 20 (10/7/3) | 9: label kloroplast, order ljusreaktionen, order Calvincykeln, 2 self, number (5 kol), 3 text | 8 | 8, 9, 10, 11 |
| d4 | Växternas livscykel och förökning | 5: systematik, kladogram, annuell/bienn/perenn (Del 3 2–4) · blommans delar (5) · från pollenkorn till frö, n/2n (7; dubbel befruktning*, grodd*, hjärtblad*, mitos*) · pollinering och spridning (8–13) · könlig och könlös förökning (6, 14) | 24 | 20 (10/7/3) | 8: label blomma, order blomväxtens livscykel, 2 self, number (frövita 3n), 3 text | 7 | 3, 12, 15, 16 |
| d5 | Svampar och lavar | 4: ett eget rike (Del 3 15–17) · grupper och fyra levnadssätt (18–20, 23–24) · mykorrhiza och lavar (21–22) · förökning, basidiesvampar, användning (25–28) | 20 | 16 (8/6/2) | 7: order basidiesvamparnas livscykel, 2 self, 4 text | 6 | 13, 14 |
| d6 | Hållbar utveckling | 6: hållbar utveckling (Hållbar 2–7) · kolets kretslopp och kolsänkor (8–9) · klimat, växthuseffekten, albedo, permafrost (10–16; antropocen + one verified supplementary sentence) · mångfald, ekosystemtjänster, svampar i kretsloppet (17–19) · övergödning och Östersjön (20–22) · miljögifter och planetära gränser* (23–24) | 25 | 20 (10/7/3) | 8: order övergödningen i Östersjön, 2 self, number (−18 °C), 4 text | 8 | 17 |
| Σ | | 30 lessons | 138 | 112 | 48 | 43 | 17 |

`*` = supplementary (`supplement: true`).

## Findings from the slide images (after approval)

The extractor exports slide pictures to `material/_extracted/prov1/media/`. These were checked:

- **Del 2 bild 2–3:** "Vad händer med trädet?" shows a girdled tree, and "Ledtråd…" shows the bark layers with the living phloem. Girdling cites these slides.
- **Del 3 bild 5:** a flower with Swedish labels: kronblad, foderblad, fruktämne, märke, knapp, pistiller, stift, sträng, ståndare, frukt, fröämne, fröhus, frö. These terms come from the material, not from the supplement. **Decided by the user 2026-11-16:** cite this slide; kronblad, foderblad, knapp, stift and sträng are taught from the material and are **not** tagged "Kompletterande" (BUILD §4.7 assumed they would need the tag).
- **Intro bild 6:** plant cell vs animal cell with labels. The plant cell shows cell wall, cell membrane, chloroplast, vacuole, nucleus, mitochondrion, cytoplasm and plasmodesma.
- **Intro bild 20:** plasmolysed, flaccid and turgid cells in hypertonic, isotonic and hypotonic solutions.
- **Del 1 bild 5:** leaf, stem and root, each with dermal, ground and vascular tissue. So the organs are in the material (as an image).
- **Del 2 bild 5:** chloroplast with outer and inner membrane, granum, lumen, stroma and thylakoids.
- **Del 3 bild 7:** the angiosperm life cycle with embryo 2n, endosperm 3n and seed coat 2n.

## Phase 2 notes

- **Diagrams** (`src/diagrams/`): `cell`, `leaf`, `chloroplast` and `flower`, each with numbered marker positions (listed in `docs/components.md`). Content picks which numbers a `label` item shows and names them, so the terms still come from the material in Phase 3.
- **Practice** is a list per part (and across parts on `#/omgang/ova`) with a level filter, not a timed session. Cards and quiz use the session builder.
- **Best score per part:** a session counts for a part when it had at least 10 of that part's questions, or all of them (BUILD §4.6, read per part so mixed sessions work).
- **Glossary terms as cards:** a term without its own `card` is practised as a card with the term's id, so "Öva som kort" and "Kort att repetera idag" include it.

## Phase 3 notes

- **Counts:** 6 parts, 30 lessons, 138 cards, 112 quiz questions (114 after Phase 5), 48 practice items, 43 key points, 17 study questions with model answers, 123 glossary terms (all 118 concept-list terms plus 13 extra lesson terms, some on the list under a combined name).
- **Fact-check:** three separate subagents compared Del 1–2, Del 3–4 and Del 5–6 with the hub and glossary against `material/_extracted/prov1/`. Every finding was fixed. Most important: the phloem is the bark's innermost living layer (Del 2 bild 3), "kläder" is a basic need (hållbar bild 3), fungal cells are n + n after fusion (Del 3 bild 26), and the pollination definition cites hållbar bild 18.
- **Verified on the web (2026-11-16):** Planetary Health Check 2026 (Potsdam Institute for Climate Impact Research, 21 Sep 2026): seven of nine planetary boundaries transgressed. The slide (hållbar bild 24) shows an older assessment with six of nine; Plugga says so. Anthropocene: rejected as a formal epoch by the IUGS in March 2024.
- **Extra correction row** on "Om materialet": seed ploidy (Del 3 bild 7 text says the seed is 2n; the slide's image shows embryo 2n, endosperm 3n, seed coat 2n).
- **Quiz options** were rewritten so the right answer is not the obviously longest option (BUILD §8.6).
- **Without the summary deck:** `Biologi nivå 2.pptx` was not on Linus2026, so Phase 3 used only the lesson decks and the course document.

## Phase 4 notes

- **Hosted site** (`dist/site`): index.html, `manifest.webmanifest` (generated from the course in vite.config.ts), `sw.js` (network first, cache fallback), `icons/` (rendered by `scripts/make-icons.mjs`), `version.json` (build time, for the update toast). The backup file has none of these and still makes no requests.
- **Deploy:** `.github/workflows/deploy.yml` builds, runs the unit specs and publishes `dist/site` to GitHub Pages on every push to main. Needs a one-time setting in the repository (Pages › Source: GitHub Actions).
- **QR codes:** uqr 0.1.3 (MIT, Project Nayuki and Anthony Fu), bundled; its notice is kept as an HTML comment in every build. jsQR (Apache-2.0) is a dev dependency used only to check in a unit test that the codes decode.
- **iPhone storage:** WebKit may evict data for sites that have not been used for a while; persistent storage is granted mainly to home-screen web apps (WebKit blog, "Updates to Storage Policy"). Mina framsteg words the tip that way and asks for `navigator.storage.persist()` after the first real progress.
- **Progress schema:** additive field `settings.backupSnoozedUntil` ("Inte nu" on the backup card); `Course.url` holds the published address.

## Phase 5 notes

- **Quality gates** (`tests/quality.e2e.ts`, real site): every route (parts × tabs, hubs, Prov 2, Mina framsteg, the `#/omgang/…` pages, an unknown route) renders an h1, a title ending in "| Plugga", the current breadcrumb, no console errors and no requests to other sites; a scan of all rendered text and `aria-label`/`title`/`alt`/`placeholder` finds no English UI words; axe at 375 × 812, 820 × 1180 and 1440 × 900 in light and dark, in all three browsers; file size; start-up (Chromium only: CPU throttling needs its DevTools protocol).
- **Start-up:** `main.ts` sets `performance.mark("plugga-ready")` after the first render. With Chromium's CPU slowed down 4× it was about 0.13 s on Linus2026 (three runs: 125–128 ms, local server); the test requires under 1 s.
- **Size:** `dist/site/index.html` about 470 KB, the backup file about the same; the budget is 700 KB.
- **Final screenshots** of the real site: `npm run shots:site` → `review/fas5/` (`tests/site.shots.ts`). Fixed after looking at them: the sidebar progress bars were only as wide as the part title; the icon-only "Dela" button on phones had a filled background unlike the other top-bar icon buttons.
- **Handover:** `README.md` (Swedish, maintainer and student parts), `.claude/skills/ny-del` and `.claude/skills/publicera`.
- **Independent review** (a subagent that had not seen the work, against BUILD.md §12) and what was fixed:
  - The test course no longer borrows the real Prov 2 or `currentExam`: it has its own upcoming Prov 2, so adding Prov 2 parts or moving to Prov 3 does not break `learning.e2e.ts` or the unit specs. The specs that check the real Prov 2 on the real site (`app.e2e.ts`) still need updating then; README and `/ny-del` say which.
  - `/publicera`: the live `version.json` is compared with the time of the push (the workflow builds again, so the build time always differs from the local one); the first push has no `origin/main`; the update toast appears when the open tab becomes visible again.
  - README: `npx playwright install` after `npm ci`; a commit step before `git push`.
  - The language scan also opens running sessions, feedback, results, the share, reset and shortcut dialogs.
  - A mastery unit test compared a value with itself; it now checks the rescaling.
  - `index.html` takes the course title, area, id and address from the course (`%course.title%` …, filled in by `vite.config.ts`), so only `content/` names the subject. The browser bar colour comes from the `--bg` token; the print border uses `--line`; the unused `FAVICON_SVG` is gone.
  - The service worker revalidates pages with the server (`cache: "no-cache"`), so the HTTP cache never holds back a new version.
  - Del 1 had one A-level quiz question; two were added (`d1-q17` osmosis across a sugar membrane, `d1-q18` destillerat vatten vs isoton), so Del 1 is 18 questions, 8 E / 7 C / 3 A. Both were fact-checked by a separate subagent.
  - Left as is: the content check's messages live in `src/check.ts`, not `sv.ts` (they are Swedish and only shown when the content is broken); the offline test runs in Chromium only (Playwright cannot take Firefox and WebKit offline with a service worker reliably); start-up timing is Chromium only.

## Prov 2

Added part by part with `/ny-del`. The material is in `material/prov2/Cellbiologi/` (not in Git), extracted to `material/_extracted/prov2/`.

| Id | Title | Lessons (source) | Cards | Quiz (E/C/A) | Practice | Key points |
| --- | --- | --- | --- | --- | --- | --- |
| d7 | Cellens molekyler och cellandningen (v. 46) | 6: proteiner och aminosyror (Cellbiologi del 1, 1–2, 6–9) · kolhydrater, nukleotider och lipider (10–13) · ATP, aktiveringsenergi och enzymer (14–21) · glykolysen och citronsyracykeln (22, 24–29, 32) · andningskedjan och mitokondrien (30–35) · jäsning, mjölksyra och Coricykeln (2, 11, 14, 22–23, 35–39) | 25 | 20 (10/7/3) | 10: label mitokondrie, order cellandningen, order citronsyracykeln, 2 self, 2 number (6 CO2, 2 ATP netto), 3 text | 8 |
| d8 | Cellens struktur och kommunikation (v. 47) | 6: cellmembranet och dess proteiner (Cellens struktur 1–4) · transport genom membranet (5–9) · organellerna och endomembransystemet (Cellbiologi del 1, 3–5; Cellens struktur 10–15) · cellskelettet och motorproteinerna (16–22) · signaler, receptorer och cellkopplingar (23–30; Cellbiologi del 1, 13) · differentiering, apoptos och stamceller (31–34) | 25 | 20 (10/7/3) | 10: label djurcell, order proteinets väg ut, order signalen, 3 self, 4 text | 8 |

- **Decided with the user 2026-11-17:** one part per deck. Cellbiologi del 1 was last week (v. 46), Cellens struktur och kommunikation this week (v. 47); the parts show the week in the eyebrow (`Week.dates`). The organelle overview in Cellbiologi del 1, bild 3–5, belongs to Del 8.
- **The teacher's "Instuderingsfrågor, cellbiologi"** (uploaded 2026-11-30, copied to `material/prov2/Cellbiologi/`):
  - `readingList` is now its reading list, verbatim: Biomolekyler s. 24–43, Cellens struktur och transportsystem s. 44–67, Cellens ämnesomsättning s. 68–80, Cellens differentiering s. 90–98. `sv.hub.readingIntro` says "så som läraren har angett dem", which is true for both exams.
  - Its 28 questions are `prov2-iq08`–`iq35` (`content/biologi2/prov2/questions.ts`), shown first, under the document's six section headings and with its own numbers (the document restarts the numbering in some sections; Plugga keeps it so students can match the paper).
  - It has no concept list, so `themes` is still not set: the glossary groups the 83 Prov 2 terms by part (theme = part title), and no term has `extra`.
- **Study questions, in the order shown:** the teacher's document (28), "Bygg en modell av cellandningen" (`prov2-iq01`–`iq07`, the group task's questions), and "Fler frågor från Plugga" (`prov2-iq36`–`iq47`, 12 questions written for wider practice before the exam: photosynthesis vs respiration, ATP synthase in both organelles, activation energy, the mitochondrion, an enzyme's way out of the cell, lysosome pumps, steroid hormones, telomeres, meristem vs stem cells, fatty acids, lactic acid, Crabtree vs Warburg). 47 in all.
- **Additive schema field `StudyQuestion.group`:** a heading the question is listed under; consecutive questions with the same group share it (`StudyQuestions.ts`, `docs/components.md`). Prov 1 has no groups and looks as before.
- **Supplementary in the model answers** (`+>`): glycogen, fat and starch as stores (iq17, which the lessons don't cover; iq09), sex hormones (iq11), what unipotent means and that adult stem cells replace worn-out cells (iq24), how fish regulate salts (iq30), uses in food and health care (iq33), plant cuttings (iq44).
- **Glossary ids** that Prov 1 already uses get `-prov2`: `t-atp-prov2`, `t-cellandning-prov2`, `t-totipotenta-prov2`.
- **Corrections** on the Prov 2 hub's "Om materialet" (each backed by the deck's own pictures):
  - Cellbiologi del 1 bild 24: CO2 forms when pyruvic acid becomes acetyl-CoA and in the citric acid cycle, not in all three steps.
  - Bild 16–17: every reaction needs activation energy (bild 18–19); ATP supplies energy to energy-requiring reactions, enzymes lower the activation energy.
  - Bild 32: oxygen takes the electrons and forms water; ATP synthase makes ATP (bild 30–31).
- **Small fixes, no correction row:**
  - O2 + 4H+ + 4e- → 2H2O, and hemoglobin as "fyra globulära proteiner".
  - Glycolysis gives 2 ATP *netto*; omättad means at least one double bond.
  - Endoterm/exoterm is kept as the slides' words, with a supplementary note on endergon/exergon.
  - Dynein makes neighbouring microtubules slide (the picture on bild 20), and nerve cells signal chemically.
  - Tight junctions are sealed, not fused; fat-soluble substances such as steroid hormones pass the membrane.
  - Spellings: dynein, oxalättiksyra.
- **Supplementary:** the endergon/exergon note (d7-l3) and what "unipotent" means (d8-l6, `t-unipotenta`). The deck never writes out the formula for cellular respiration; bild 21 shows glucose + O2 → CO2 + H2O + ATP as a picture, which is used.
- **Diagrams:** `mitochondrion` (labels from bild 33) and `animalcell` (organelles from bild 4), drawn in `src/diagrams/`. The test course's Prov 2 part has one label item for each.
- **Fact-check:** two separate subagents compared Del 7 (with the hub) and Del 8 with the material and the slide pictures. Every finding was fixed except: lysosomes and programmed cell death, channels closing at high or low concentration, and peroxisomes in the endomembrane system are kept as the teacher teaches them (simplified, not wrong for the course).
- **Tests:** the real-site specs now expect Prov 2 to have parts (overview hero "Läs Proteiner och aminosyror", the Prov 2 hub with reading list, 7 study questions and 3 corrections). `quality.e2e.ts` walks the Prov 2 hub's sections and runs axe on `#/d7/ova` and `#/prov2/fragor`.

## Final check before Prov 2 (2026-11-30)

Asked for by the user a week before the exam. What was checked and changed:

- **Content audit** beyond `npm run check` (all eight parts): answer positions, levels, text marks, chemistry marks, card length (25 words), explanation length (3 sentences), duplicates, glossary card links, and which Prov 2 lessons the study questions cover. Only real finding: **answer-length bias**. In Del 7 the right option was the longest in 13 of 20 questions (length ratio 1.30), in Del 8 in 9 of 20. 16 items were rewritten (same right answer, distractors still wrong): now 7 and 6 of 20, ratio 1.04 and 0.99. Prov 1 is unchanged (Del 2 and Del 5 still have a mild bias, ratio 1.20; they are repetition).
- **Consistency:** three places still had wording from before the Prov 2 fact-check ("2 ATP" without netto in d7-p5 and prov2-iq03, "transporterar organeller" in d8-p6). Fixed.
- **Glossary search on phones:** `.sk-inputwrap` has `flex: 1 1 200px` for the answer row in Öva; inside the glossary's vertical stack the basis became a 200px height, leaving a large gap (on both hubs since Phase 5). `.sk-stack > .sk-inputwrap { flex: none; }` fixes it.
- **Overview tiles** now follow the exam students work on: once the upcoming exam has parts, the first tile is "Så mycket av prov 2 sitter" and the study-question tile counts that exam's questions (0 av 47). Before, they showed Prov 1 (BUILD §4.9 lists "Prov 1 repeterat", written before Prov 2 had material).
- **Wording:** the upcoming hub's lead says "Allt inför provet på ett ställe: …" once it has parts (`sv.hub.leadUpcomingReady`); a glossary without concept-list themes says "Alla begrepp från lektionerna, ordnade efter del." (`sv.glossary.introByPart`).
- **Looked at** on a phone and a desktop (headless Chromium, local build): overview, Prov 2 hub, Del 7, a running quiz with feedback, provsimulering, glossary, Del 8 practice, cards. No console errors. Size about 600 KB (budget 700 KB).

## Exam week (2026-12-02)

The user asked for research on study platforms and study strategies, and then for the four proposals the report put before Prov 2. The report and its notes are **outside the repository**, in `C:\plugga 1\reports\` and `C:\plugga 1\research_notes\` ("Studiestrategier och plattformar för Plugga"). It also lists proposals 5–21 for after the exam.

1. **The exam date steers card reviews** (`src/srs.ts`, `dueDate`). A card of an upcoming exam whose next turn would fall on the exam day or later comes back on one of the last `EXAM_WINDOW` (3) days before it, spread by card id, unless it already moved up in those days. Nothing new is saved: the stored schedule is always the ordinary one, the last step is worked out from box and due date, and from the exam day on the ordinary dates count again. `NCard.examDate` (course.ts) carries the date while the exam's `status` is `upcoming`. Everything that asks "is it due" goes through `dueDate`/`isDue`; do not compare `state.due` directly.
2. **At most one box a day.** "Jag kan den" on a card that is not due only counts as seen; the box and the date stay. The results page says so (`sv.cards.earlyNote`). "Behöver öva" works as before. This changes BUILD §4.5, where every "Jag kan den" moved the card up.
3. **"Förhör mig" and key points** (`StudyQuestions.ts`). One question at a time in mixed order, "Inte än" first and "Jag kan den" last (`studyQuizOrder` in session.ts); the heading is hidden and the grade buttons are missing until the model answer is shown. `#/<exam>/fragor?forhor=1` starts it. The additive field `StudyQuestion.keyPoints` (2–5 per question) is a checklist shown with the model answer; "Jag kan den" needs every point ticked. The ticks are not saved. All 47 Prov 2 questions have key points, taken from their model answers and checked by a separate subagent (44 sets revised). Prov 1's 17 questions have none and work as before.
4. **Retrieval first in the last week** (`examWeek` in `src/recommend.ts`): due cards of the exam (from 3), unread lessons and quizzes, Mina missar, study questions not marked "Jag kan den", an exam simulation (not if one was handed in during the last two days), a mixed quiz. The day before: no new lessons, study questions or simulation.

**Known wording left as is:** the card results still say "20 av 20 sitter" for cards answered "Jag kan den", although a card "sitter" from box 3 everywhere else (BUILD §4.5 copy).

## Phase status

| Phase | Status |
| --- | --- |
| 0 · Read and plan | Done, approved 2026-11-16 |
| 1 · Foundation | Done (commit `5b60029`, together with Phase 0); checkpoint shown with screenshots in `review/fas1/` |
| 2 · Learning features | Done 2026-11-16 (on Linus2026); screenshots of the test course in `review/fas2/` |
| 3 · Content | Done 2026-11-16; approved by the user (they started Phase 4) |
| 4 · Sharing and keeping progress | Done 2026-11-16 (no checkpoint) |
| 5 · Quality and handover | Done 2026-11-17; published the same day (workflow run green, live site checked: version, routes, no errors or other-site requests, progress kept after reload, offline after one visit) |
