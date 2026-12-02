/** Unit specs (no browser): spaced repetition, session settings, sampling, Mina missar, best score, restore. */
import { test, expect } from "@playwright/test";
import { dueDate, EXAM_WINDOW, INTERVALS, isDue, rateCard } from "../src/srs.ts";
import { recommend } from "../src/recommend.ts";
import {
  allocate,
  applyMissed,
  cardPool,
  interleave,
  newQuizRun,
  parseSettings,
  pickCards,
  pickQuiz,
  quizPool,
  recordAttempt,
  rememberedSettings,
  restoreRun,
  scoreQuiz,
  settingsQuery,
  studyQuizOrder,
  urvalLabel,
} from "../src/session.ts";
import { loadCourse } from "../src/course.ts";
import { emptyProgress } from "../src/store/progress.ts";
import { boxCounts, cardsDueToday, partMastery } from "../src/mastery.ts";
import { checkCourse } from "../src/check.ts";
import { DIAGRAM_IDS, DIAGRAM_MARKERS } from "../src/diagrams/index.ts";
import { course as fixture } from "./fixtures/course.ts";

const c = loadCourse(fixture);
const d1 = c.partById.get("d1")!;
const TODAY = "2026-11-16";

/** Deterministic random numbers for repeatable sampling. */
function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

test.describe("spaced repetition (§4.5)", () => {
  test("Leitner boxes with intervals 0, 1, 3, 7 and 16 days", () => {
    expect(INTERVALS).toEqual({ 1: 0, 2: 1, 3: 3, 4: 7, 5: 16 });
    // A card moves up one box each time it is due.
    let st = rateCard(undefined, true, TODAY);
    expect(st).toEqual({ box: 2, due: "2026-11-17", seen: 1 });
    st = rateCard(st, true, "2026-11-17");
    expect(st).toMatchObject({ box: 3, due: "2026-11-20" });
    st = rateCard(st, true, "2026-11-20");
    st = rateCard(st, true, "2026-11-27");
    expect(st).toMatchObject({ box: 5, due: "2026-12-13" });
    expect(rateCard(st, true, "2026-12-13").box).toBe(5);
    expect(rateCard(st, false, "2026-12-13")).toEqual({ box: 1, due: "2026-12-13", seen: 5 });
  });

  test("a card moves up at most one box a day", () => {
    const first = rateCard(undefined, true, TODAY);
    // Known again the same evening: the box and the date stay, only the count goes up.
    const again = rateCard(first, true, TODAY);
    expect(again).toEqual({ box: 2, due: "2026-11-17", seen: 2 });
    // "Behöver öva" always counts, and a card that was due today can move up after it.
    const failed = rateCard(again, false, TODAY);
    expect(failed).toEqual({ box: 1, due: TODAY, seen: 3 });
    expect(rateCard(failed, true, TODAY)).toMatchObject({ box: 2, due: "2026-11-17" });
  });

  test("an upcoming exam brings its cards back once in the days before it", () => {
    const exam = "2026-12-07";
    const card = { id: "d7-k01", examDate: exam };
    const state = (box: 3 | 4 | 5, due: string) => ({ box, due, seen: 3 });
    const inWindow = (d: string) => d >= "2026-12-04" && d <= "2026-12-06";
    // Moved to box 4 on 2 December: the next turn would be 9 December, after the exam.
    expect(inWindow(dueDate(state(4, "2026-12-09"), card, "2026-12-02"))).toBe(true);
    // Moved to box 5 on 28 November: the next turn would be 14 December.
    expect(inWindow(dueDate(state(5, "2026-12-14"), card, "2026-12-02"))).toBe(true);
    // Due exactly on the exam day is too late as well.
    expect(inWindow(dueDate(state(4, "2026-12-07"), card, "2026-12-02"))).toBe(true);
    // A turn before the exam is left alone, and so is a card that moved up inside the window.
    expect(dueDate(state(3, "2026-12-05"), card, "2026-12-02")).toBe("2026-12-05");
    expect(dueDate(state(4, "2026-12-12"), card, "2026-12-05")).toBe("2026-12-12");
    // Without an upcoming exam, and from the exam day on, the ordinary date counts.
    expect(dueDate(state(4, "2026-12-09"), { id: "d7-k01" }, "2026-12-02")).toBe("2026-12-09");
    expect(dueDate(state(4, "2026-12-09"), card, exam)).toBe("2026-12-09");
    // The cards are spread over the whole window.
    const days = new Set(Array.from({ length: 25 }, (_, i) => dueDate(state(5, "2026-12-14"), { id: `d7-k${String(i + 1).padStart(2, "0")}`, examDate: exam }, "2026-12-02")));
    expect(days.size).toBe(EXAM_WINDOW);
  });

  test("a card the exam brought back can move up, and is then left alone until after the exam", () => {
    const card = { id: "d7-k01", examDate: "2026-12-07" };
    const st = { box: 4 as const, due: "2026-12-09", seen: 3 };
    const due = dueDate(st, card, "2026-12-06");
    expect(isDue(st, card, "2026-12-06")).toBe(true);
    const next = rateCard(st, true, "2026-12-06", due);
    expect(next).toEqual({ box: 5, due: "2026-12-22", seen: 4 });
    // Never due again on the same day, the day before the exam included.
    expect(isDue(next, card, "2026-12-06")).toBe(false);
  });
});

test.describe("the exam week", () => {
  // The test course's Prov 2 (7 December) with a third card and a study question.
  const exam = loadCourse({
    ...fixture,
    exams: fixture.exams.map((e) => (e.id === "prov2" ? { ...e, studyQuestions: [{ id: "prov2-xiq01", n: 1, q: "Vad finns i cellkärnan?", modelAnswer: "Arvsmassan.", refs: ["d7-l1"] }] } : e)),
    weeks: fixture.weeks.map((w) => (w.id === "d7" ? { ...w, cards: [...w.cards, { id: "d7-xk03", front: "Organell", back: "Del av cellen med en egen uppgift.", lesson: "d7-l1" }] } : w)),
  });
  const DAY = "2026-12-02";
  const read = () => {
    const p = emptyProgress(exam.id);
    p.lessons["d7-l1"] = DAY;
    p.quiz.best.d7 = 100;
    return p;
  };

  test("before the last week the usual order counts", () => {
    const p = read();
    p.missed["d7-xq01"] = 0;
    expect(recommend(exam, p, "2026-11-25").rule).toBe(4);
  });

  test("due cards, then lessons, mistakes, study questions, a simulation and a mixed quiz", () => {
    const p = emptyProgress(exam.id);
    expect(recommend(exam, p, DAY)).toMatchObject({ rule: 3, href: "#/d7?lektion=d7-l1" });
    const q = read();
    q.missed["d7-xq01"] = 0;
    for (const id of ["d7-xk01", "d7-xk02", "d7-xk03"]) q.cards[id] = { box: 2, due: DAY, seen: 1 };
    expect(recommend(exam, q, DAY).rule).toBe(2);
    for (const id of ["d7-xk01", "d7-xk02", "d7-xk03"]) q.cards[id].due = "2026-12-03";
    expect(recommend(exam, q, DAY).rule).toBe(6);
    delete q.missed["d7-xq01"];
    expect(recommend(exam, q, DAY)).toMatchObject({ rule: 8, href: "#/prov2/fragor?forhor=1" });
    q.study["prov2-xiq01"] = "kan";
    expect(recommend(exam, q, DAY).rule).toBe(4);
    q.quiz.attempts.push({ at: `${DAY}T09:00:00.000Z`, kind: "quiz", mode: "prov", scope: "prov:prov2", parts: ["d7"], correct: 1, total: 2, counts: true });
    expect(recommend(exam, q, DAY).rule).toBe(7);
  });

  test("the day before the exam: no new lessons and no simulation", () => {
    expect(recommend(exam, emptyProgress(exam.id), "2026-12-06").rule).toBe(7);
  });

  test("Förhör mig asks the ones marked Inte än first and Jag kan den last", () => {
    const qs = ["a", "b", "c", "d"].map((id, i) => ({ id, n: i + 1, q: id, modelAnswer: id, refs: [] }));
    const p = emptyProgress(exam.id);
    p.study.a = "kan";
    p.study.c = "inte-an";
    const order = studyQuizOrder(qs, p, seeded(3)).map((q) => q.id);
    expect(order[0]).toBe("c");
    expect(order[3]).toBe("a");
    expect([...order].sort()).toEqual(["a", "b", "c", "d"]);
  });
});

test.describe("session settings (§4.4)", () => {
  test("URL first, then remembered, then defaults; invalid values ignored", () => {
    const s = parseSettings("quiz", { antal: "15", niva: "C,E", lage: "prov", tid: "20" }, { antal: "5", ordning: "ordning" }, c, { part: d1 });
    expect(s).toMatchObject({ urval: "del", antal: 15, niva: ["E", "C"], ordning: "ordning", lage: "prov", tid: 20 });
    const bad = parseSettings("quiz", { antal: "7", niva: "X", lage: "nej", tid: "45", urval: "prov:finns-inte" }, undefined, c, {});
    expect(bad).toMatchObject({ urval: "prov:prov2", antal: 10, niva: [], lage: "ova", tid: 0 });
    expect(parseSettings("kort", { urval: "missar" }, undefined, c, { part: d1 }).urval).toBe("del");
    expect(parseSettings("quiz", { urval: "idag" }, undefined, c, { part: d1 }).urval).toBe("del");
    expect(parseSettings("quiz", { urval: "delar:d9,d2,d1" }, undefined, c, {}).urval).toBe("delar:d1,d2");
  });
  test("settings round-trip through the URL; the selection is not remembered", () => {
    const s = parseSettings("quiz", { urval: "prov:prov1", antal: "alla", niva: "A", ordning: "blandad", lage: "prov", tid: "ingen" }, undefined, c, {});
    expect(settingsQuery("quiz", s)).toEqual({ urval: "prov:prov1", antal: "alla", niva: "A", ordning: "blandad", lage: "prov", tid: "ingen" });
    expect(parseSettings("quiz", settingsQuery("quiz", s), undefined, c, {})).toEqual(s);
    expect(rememberedSettings("quiz", s).urval).toBeUndefined();
    const k = parseSettings("kort", { vand: "1", antal: "30" }, undefined, c, { part: d1 });
    expect(settingsQuery("kort", k)).toEqual({ urval: "del", antal: "30", ordning: "blandad", vand: "1" });
  });
  test("the exam hub defaults to an exam simulation", () => {
    const exam = c.examById.get("prov1")!;
    expect(parseSettings("quiz", {}, undefined, c, { exam })).toMatchObject({ urval: "prov:prov1", antal: 20, lage: "prov", tid: 20 });
  });
  test("labels for the session header", () => {
    expect(urvalLabel(c, "del", { part: d1 })).toBe("Växtcellen och transport över membran");
    expect(urvalLabel(c, "prov:prov1", {})).toBe("Hela prov 1");
    expect(urvalLabel(c, "delar:d1,d2", {})).toBe("Del 1 och 2");
    expect(urvalLabel(c, "missar", {})).toBe("Mina missar");
  });
});

test.describe("pools and sampling", () => {
  test("pools follow the selection and the level filter", () => {
    const p = emptyProgress(c.id);
    expect(quizPool(c, p, "del", [], { part: d1 })).toHaveLength(12);
    expect(quizPool(c, p, "del", ["E"], { part: d1 })).toHaveLength(6);
    expect(quizPool(c, p, "prov:prov1", [], {})).toHaveLength(16);
    expect(quizPool(c, p, "allt", [], {})).toHaveLength(18);
    expect(quizPool(c, p, "missar", [], {})).toHaveLength(0);
    p.missed["d1-xq03"] = 0;
    expect(quizPool(c, p, "missar", [], {}).map((q) => q.id)).toEqual(["d1-xq03"]);
    expect(cardPool(c, p, "begrepp:prov1", {}, TODAY)).toHaveLength(9);
    expect(cardPool(c, p, "idag", {}, TODAY)).toHaveLength(0);
    p.cards["d1-xk01"] = { box: 1, due: TODAY, seen: 1 };
    p.cards["t-vakuol"] = { box: 2, due: "2026-11-10", seen: 1 };
    p.cards["d1-xk02"] = { box: 3, due: "2026-11-20", seen: 2 };
    expect(cardPool(c, p, "idag", {}, TODAY).map((x) => x.id)).toEqual(["d1-xk01", "t-vakuol"]);
    expect(cardsDueToday(c, p, TODAY)).toBe(2);
    expect(boxCounts(c, p)).toEqual([1, 1, 1, 0, 0]);
  });
  test("allocate splits proportionally and never more than a group holds", () => {
    expect(allocate([12, 4], 8)).toEqual([6, 2]);
    expect(allocate([20, 20, 20], 10).reduce((a, b) => a + b)).toBe(10);
    expect(allocate([1, 30], 10)).toEqual([0, 10]);
    expect(allocate([3, 3], 20)).toEqual([3, 3]);
  });
  test("interleaving: never three in a row from one part when avoidable", () => {
    for (let seed = 1; seed < 200; seed++) {
      const rng = seeded(seed);
      const out = interleave([Array(6).fill("a"), Array(5).fill("b"), Array(4).fill("c")], rng);
      expect(out).toHaveLength(15);
      for (let i = 2; i < out.length; i++) expect(out[i] === out[i - 1] && out[i] === out[i - 2]).toBe(false);
    }
  });
  test("a quiz samples proportionally across parts and shuffles options with Blandad", () => {
    const p = emptyProgress(c.id);
    const s = parseSettings("quiz", { urval: "prov:prov1", antal: "10" }, undefined, c, {});
    const picked = pickQuiz(quizPool(c, p, s.urval, s.niva, {}), s, seeded(7));
    expect(picked).toHaveLength(10);
    expect(new Set(picked.map((x) => x.id)).size).toBe(10);
    expect(picked.filter((x) => x.id.startsWith("d1-")).length).toBe(8);
    for (const x of picked) expect([...x.options].sort()).toEqual([...c.quizById.get(x.id)!.options].sort());
    const inOrder = pickQuiz(quizPool(c, p, "del", [], { part: d1 }), { ...s, urval: "del", antal: "alla", ordning: "ordning" });
    expect(inOrder.map((x) => x.id)).toEqual(d1.quiz.map((q) => q.id));
    expect(inOrder[0].options).toEqual(d1.quiz[0].options);
  });
  test("cards: due first, then new, then the rest", () => {
    const p = emptyProgress(c.id);
    p.cards["d1-xk05"] = { box: 2, due: TODAY, seen: 1 };
    p.cards["d1-xk06"] = { box: 4, due: "2026-11-30", seen: 3 };
    const s = parseSettings("kort", { antal: "10" }, undefined, c, { part: d1 });
    const ids = pickCards(cardPool(c, p, "del", { part: d1 }, TODAY), s, p, TODAY, seeded(3));
    expect(ids).toHaveLength(10);
    expect(ids).toContain("d1-xk05");
    expect(ids).not.toContain("d1-xk06");
  });
});

test.describe("Mina missar and best score (§4.6)", () => {
  test("a question leaves Mina missar after two right answers in later sessions", () => {
    const p = emptyProgress(c.id);
    applyMissed(p, "q", false);
    expect(p.missed.q).toBe(0);
    applyMissed(p, "q", true);
    expect(p.missed.q).toBe(1);
    applyMissed(p, "q", false);
    expect(p.missed.q).toBe(0);
    applyMissed(p, "q", true);
    applyMissed(p, "q", true);
    expect("q" in p.missed).toBe(false);
    applyMissed(p, "other", true);
    expect("other" in p.missed).toBe(false);
  });
  test("best score counts only with 10+ questions from the part, or all of them", () => {
    const p = emptyProgress(c.id);
    const run5 = newQuizRun(d1.quiz.slice(0, 5).map((q) => ({ id: q.id, options: q.options })), { lage: "ova", scope: "d1", label: "", minutes: 0, now: 0 });
    for (const it of run5.items) run5.answers[it.id] = c.quizById.get(it.id)!.answer;
    const a5 = recordAttempt(p, c, run5, scoreQuiz(c, run5), "2026-11-16T10:00:00Z");
    expect(a5).toMatchObject({ correct: 5, total: 5, counts: false });
    expect(p.quiz.best.d1).toBeUndefined();

    const run10 = newQuizRun(d1.quiz.slice(0, 10).map((q) => ({ id: q.id, options: q.options })), { lage: "prov", scope: "d1", label: "", minutes: 10, now: 0 });
    for (const it of run10.items.slice(0, 7)) run10.answers[it.id] = c.quizById.get(it.id)!.answer;
    const score = scoreQuiz(c, run10);
    expect(score.perLevel.map((l) => l.level)).toEqual(["E", "C"]);
    expect(recordAttempt(p, c, run10, score, "2026-11-16T11:00:00Z").counts).toBe(true);
    expect(p.quiz.best.d1).toBe(70);
    expect(partMastery(d1, p, TODAY).status).toBe("inProgress");
    expect(run10.deadline).toBe(600_000);

    const d2 = c.partById.get("d2")!;
    const runAll = newQuizRun(d2.quiz.map((q) => ({ id: q.id, options: q.options })), { lage: "ova", scope: "d2", label: "", minutes: 0, now: 0 });
    for (const it of runAll.items) runAll.answers[it.id] = c.quizById.get(it.id)!.answer;
    recordAttempt(p, c, runAll, scoreQuiz(c, runAll), "2026-11-16T12:00:00Z");
    expect(p.quiz.best.d2).toBe(100);
  });
});

test.describe("restoring a saved session", () => {
  test("unknown ids are dropped and changed options refreshed", () => {
    const run = restoreRun(c, {
      type: "quiz",
      lage: "prov",
      scope: "d1",
      label: "x",
      items: [{ id: "borttagen", options: [] }, { id: "d1-xq01", options: ["a", "b"] }],
      answers: { "d1-xq01": "I kloroplasterna", borttagen: "a" },
      flagged: ["borttagen"],
      index: 5,
      deadline: 123,
    });
    expect(run).not.toBeNull();
    expect(run!.type === "quiz" && run!.items).toEqual([{ id: "d1-xq01", options: c.quizById.get("d1-xq01")!.options }]);
    expect(run!.type === "quiz" && run!.answers).toEqual({ "d1-xq01": "I kloroplasterna" });
    expect(run!.index).toBe(0);
    expect(restoreRun(c, { type: "kort", queue: ["finns-inte"] })).toBeNull();
    expect(restoreRun(c, "trasig")).toBeNull();
  });
});

test.describe("the test course", () => {
  test("has zero content errors and uses every diagram", () => {
    const r = checkCourse(fixture, { diagrams: DIAGRAM_IDS, diagramMarkers: DIAGRAM_MARKERS });
    expect(r.errors).toEqual([]);
    const used = new Set(c.parts.flatMap((p) => p.practice).flatMap((x) => (x.kind === "label" ? [x.diagram] : [])));
    expect([...used].sort()).toEqual([...DIAGRAM_IDS].sort());
  });
  test("a label marker the diagram doesn't have is an error", () => {
    const broken = structuredClone(fixture);
    const item = broken.weeks[0].practice.find((x) => x.kind === "label");
    if (item && item.kind === "label") item.markers.push({ n: 42, answer: "Något" });
    const r = checkCourse(broken, { diagrams: DIAGRAM_IDS, diagramMarkers: DIAGRAM_MARKERS });
    expect(r.errors.map((e) => e.text).join("\n")).toContain("ingen markering 42");
  });
});
