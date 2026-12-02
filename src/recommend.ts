/**
 * "Fortsätt plugga": the single recommended next step (BUILD.md §4.9). First match wins.
 * In the last week before an upcoming exam with parts, retrieval comes first (examWeek below, rules
 * 2, 3, 6, 8, 4 and 7 in that order). Otherwise:
 *  1. An unfinished session                          -> "Fortsätt där du slutade"
 *  2. 10+ cards due                                  -> "Repetera 12 kort"
 *  3. The upcoming exam has parts: next unread lesson there, then its quiz
 *  4. The upcoming exam is within 14 days and has parts -> exam simulation
 *  5. Weakest part of the latest done exam below 70 %  -> "Repetera del 2"
 *  6. Mina missar not empty                          -> "Öva på missarna"
 *  7. Otherwise                                      -> mixed quiz from the latest done exam
 */
import type { NCourse, NPart } from "./course.ts";
import { doneExams, upcomingExam } from "./course.ts";
import type { Progress } from "./store/progress.ts";
import { cardsDueBy, cardsDueToday, partMastery } from "./mastery.ts";
import { daysBetween, todayISO } from "./format.ts";
import { buildQuery, to } from "./router.ts";
import { sv } from "./i18n/sv.ts";

export interface Recommendation {
  rule: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 0;
  title: string;
  meta?: string;
  href: string;
  button: string;
}

/** Days before the exam when retrieval practice goes before everything but a running session. */
const EXAM_WEEK = 7;
/** Cards due from the exam's parts that are enough to recommend a card session in the exam week. */
const EXAM_WEEK_DUE = 3;

/**
 * The exam week: cards that are due, unread lessons and quizzes (not the day before), Mina missar, the
 * study questions not marked "Jag kan den", an exam simulation (not the day before, and not if one was
 * handed in during the last two days) and last a short mixed quiz. Null outside the exam week.
 */
function examWeek(c: NCourse, p: Progress, today: string): Recommendation | null {
  const exam = upcomingExam(c);
  const parts = exam ? c.partsOf(exam.id) : [];
  const days = exam?.date ? daysBetween(today, exam.date) : -1;
  if (!exam || !parts.length || days < 0 || days > EXAM_WEEK) return null;
  const eve = days <= 1;
  const button = sv.recommend.goContinue;

  if (cardsDueBy(c, p, today, today, exam.id) >= EXAM_WEEK_DUE) {
    return { rule: 2, title: sv.recommend.reviewCards(cardsDueToday(c, p, today)), href: to.session("kort", { urval: "idag" }), button };
  }
  if (!eve) {
    const next = nextInParts(parts, p);
    if (next) return next;
  }
  if (parts.some((part) => part.quiz.some((q) => q.id in p.missed))) {
    return { rule: 6, title: sv.recommend.practiseMistakes, href: to.session("quiz", { urval: "missar" }), button };
  }
  const left = (exam.studyQuestions ?? []).filter((q) => p.study[q.id] !== "kan").length;
  if (left && !eve) {
    return { rule: 8, title: sv.recommend.studyQuiz, meta: sv.recommend.studyLeft(left), href: to.hub(exam.id, "fragor") + buildQuery({ forhor: "1" }), button };
  }
  const partIds = new Set(parts.map((part) => part.id));
  const recent = p.quiz.attempts.some((a) => a.mode === "prov" && a.parts.some((id) => partIds.has(id)) && daysBetween(a.at.slice(0, 10), today) < 2);
  if (!eve && !recent) {
    return { rule: 4, title: sv.recommend.examSimulation(exam.title.toLowerCase()), href: to.hub(exam.id, "simulering"), button };
  }
  return { rule: 7, title: sv.recommend.mixedQuiz(exam.title.toLowerCase()), href: to.session("quiz", { urval: `prov:${exam.id}`, antal: "10" }), button };
}

/** The next unread lesson in these parts, or a part quiz not done yet. */
function nextInParts(parts: readonly NPart[], p: Progress): Recommendation | null {
  for (const part of parts) {
    const next = part.lessons.find((l) => !p.lessons[l.id]);
    if (next) {
      return {
        rule: 3,
        title: sv.recommend.nextLesson(next.title),
        meta: sv.recommend.metaLesson(`${sv.nav.part(part.n)} · ${part.title}`, next.minutes),
        href: to.lesson(part.id, next.id),
        button: sv.recommend.goContinue,
      };
    }
    if (part.quiz.length && !(part.id in p.quiz.best)) {
      return { rule: 3, title: sv.recommend.takeQuiz(part.title), href: to.part(part.id, "quiz"), button: sv.recommend.goContinue };
    }
  }
  return null;
}

export function recommend(c: NCourse, p: Progress, today = todayISO()): Recommendation {
  if (p.session) {
    return { rule: 1, title: sv.recommend.resume, meta: p.session.label, href: p.session.route, button: sv.recommend.goContinue };
  }

  const week = examWeek(c, p, today);
  if (week) return week;

  const due = cardsDueToday(c, p, today);
  if (due >= 10) {
    return { rule: 2, title: sv.recommend.reviewCards(due), href: to.session("kort", { urval: "idag" }), button: sv.recommend.goContinue };
  }

  const upcoming = upcomingExam(c);
  const upcomingParts = upcoming ? c.partsOf(upcoming.id) : [];
  if (upcoming && upcomingParts.length) {
    for (const part of upcomingParts) {
      const next = part.lessons.find((l) => !p.lessons[l.id]);
      if (next) {
        return {
          rule: 3,
          title: sv.recommend.nextLesson(next.title),
          meta: sv.recommend.metaLesson(`${sv.nav.part(part.n)} · ${part.title}`, next.minutes),
          href: to.lesson(part.id, next.id),
          button: sv.recommend.goContinue,
        };
      }
      if (part.quiz.length && !(part.id in p.quiz.best)) {
        return { rule: 3, title: sv.recommend.takeQuiz(part.title), href: to.part(part.id, "quiz"), button: sv.recommend.goContinue };
      }
    }
    if (upcoming.date && daysBetween(today, upcoming.date) <= 14 && daysBetween(today, upcoming.date) >= 0) {
      return {
        rule: 4,
        title: sv.recommend.examSimulation(upcoming.title.toLowerCase()),
        href: to.hub(upcoming.id, "simulering"),
        button: sv.recommend.goContinue,
      };
    }
  }

  const done = doneExams(c)[0];
  if (done) {
    const parts = c.partsOf(done.id);
    const ranked = parts
      .map((part) => ({ part, m: partMastery(part, p, today) }))
      .sort((a, b) => a.m.percent - b.m.percent || a.part.n - b.part.n);
    const weakest = ranked[0];
    if (weakest && weakest.m.percent < 70) {
      const next = weakest.part.lessons.find((l) => !p.lessons[l.id]);
      return {
        rule: 5,
        title: sv.recommend.reviewPart(weakest.part.n),
        meta: weakest.part.title,
        href: next ? to.lesson(weakest.part.id, next.id) : to.part(weakest.part.id),
        button: sv.recommend.goContinue,
      };
    }
  }

  if (Object.keys(p.missed).length > 0) {
    return { rule: 6, title: sv.recommend.practiseMistakes, href: to.session("quiz", { urval: "missar" }), button: sv.recommend.goContinue };
  }

  if (done) {
    return {
      rule: 7,
      title: sv.recommend.mixedQuiz(done.title.toLowerCase()),
      href: to.session("quiz", { urval: `prov:${done.id}`, antal: "10" }),
      button: sv.recommend.goContinue,
    };
  }
  const first = c.parts[0];
  return { rule: 0, title: sv.recommend.startFirst, href: first ? to.part(first.id) : to.overview(), button: sv.recommend.go };
}
