/**
 * StudyQuestion list (Instuderingsfrågor, BUILD.md §4.8): each question collapsible, with a place to
 * write, "Visa exempelsvar", "Svaret finns i: …" links and self-grading ("Jag kan den" / "Inte än").
 * Progress at the top: "9 av 17 kan jag". Questions with a `group` are listed under that heading (h2).
 *
 * A question with `keyPoints` shows them with the model answer: the student ticks what their own answer
 * had, and "Jag kan den" needs every point ticked. The ticks are not saved.
 *
 * "Förhör mig" asks the questions one at a time in mixed order, the ones marked "Inte än" first and
 * the ones marked "Jag kan den" last. The heading (group) is hidden until the model answer is shown.
 */
import { h, replace } from "../dom.ts";
import { icon } from "../icons.ts";
import { sv } from "../i18n/sv.ts";
import type { App } from "../app.ts";
import type { Exam, StudyQuestion } from "../types.ts";
import { to } from "../router.ts";
import { studyQuizOrder } from "../session.ts";
import { progressMeter } from "./ProgressMeter.ts";
import { levelTag } from "./Tag.ts";
import { printView } from "../print.ts";

type Grade = "kan" | "inte-an";

function refLink(app: App, ref: string): HTMLElement | null {
  const c = app.course;
  const lesson = c.lessonById.get(ref);
  if (lesson) return h("a", { href: to.lesson(lesson.part.id, ref) }, `${sv.nav.part(lesson.part.n)} · ${lesson.lesson.title}`);
  const part = c.partById.get(ref);
  if (part) return h("a", { href: to.part(part.id) }, `${sv.nav.part(part.n)} · ${part.title}`);
  return null;
}

/**
 * The answer area, the model answer with its key points and links, and the grade buttons. In the quiz
 * (`gradeAfterModel`) the buttons come with the model answer; in the list they are always there.
 */
function answerArea(
  app: App,
  q: StudyQuestion,
  opts: { prefix: string; gradeAfterModel?: boolean; onReveal?: () => void; onGrade: (v: Grade) => void },
): (HTMLElement | null)[] {
  const areaId = `${opts.prefix}-area-${q.id}`;
  const modelId = `${opts.prefix}-model-${q.id}`;
  const know = h("button", { class: "sk-btn sk-btn--primary", type: "button", onclick: () => opts.onGrade("kan") }, icon("check", 18), sv.study.iKnow);
  const notYet = h("button", { class: "sk-btn", type: "button", onclick: () => opts.onGrade("inte-an") }, sv.study.notYet);
  const grades = h("div", { class: "sk-btnrow", "data-grades": "", hidden: !!opts.gradeAfterModel }, know, notYet);

  let points: HTMLElement | null = null;
  if (q.keyPoints?.length) {
    const boxes = q.keyPoints.map((_, i) => h("input", { type: "checkbox", class: "sk-choice__input", id: `${opts.prefix}-point-${q.id}-${i}` }));
    const paint = () => {
      know.disabled = !boxes.every((b) => b.checked);
    };
    for (const b of boxes) b.addEventListener("change", paint);
    points = h(
      "fieldset",
      { class: "sk-field sk-noprint", "data-keypoints": "" },
      h("legend", { class: "sk-label" }, sv.study.keyPoints),
      q.keyPoints.map((text, i) => h("label", { class: "sk-choice", for: boxes[i].id }, boxes[i], h("span", { class: "sk-choice__label" }, app.mdInline(text)))),
      h("p", { class: "sk-small sk-muted" }, sv.study.keyPointsHint),
    );
    paint();
  }

  const model = h(
    "div",
    { class: "sk-stack", id: modelId, hidden: true },
    h("div", { class: "sk-box sk-box--model" }, h("p", { class: "sk-eyebrow" }, sv.study.modelAnswer), app.md(q.modelAnswer)),
    q.refs.length
      ? h("p", { class: "sk-small" }, `${sv.study.answerIn} `, q.refs.map(refLink.bind(null, app)).filter(Boolean).flatMap((a, i) => (i ? [" · ", a] : [a])))
      : null,
    points,
  );
  const showBtn = h("button", { class: "sk-btn", type: "button", "aria-expanded": "false", "aria-controls": modelId }, icon("eye", 18), sv.study.showModel);
  showBtn.addEventListener("click", () => {
    const open = model.hidden;
    model.hidden = !open;
    showBtn.setAttribute("aria-expanded", String(open));
    if (opts.gradeAfterModel && open) {
      grades.hidden = false;
      opts.onReveal?.();
    }
  });
  return [
    h("label", { class: "sk-label", for: areaId }, sv.study.yourAnswer),
    h("textarea", { class: "sk-textarea sk-textarea--short", id: areaId, lang: "sv", spellcheck: "true" }),
    h("p", { class: "sk-small sk-muted" }, sv.study.notSaved),
    h("div", { class: "sk-btnrow" }, showBtn),
    model,
    grades,
  ];
}

export function studyQuestions(app: App, exam: Exam, startQuiz = false): HTMLElement {
  const qs = exam.studyQuestions ?? [];
  const root = h("div", { class: "sk-stack sk-stack--4", "data-study-list": exam.id });
  const save = (q: StudyQuestion, v: Grade) =>
    app.store.update((p) => {
      p.study[q.id] = v;
    });

  function renderList(focusQuizButton = false): void {
    const summary = h("p", { class: "sk-heading sk-num", "data-study-known": "" });
    const meter = progressMeter(0, sv.hubTabs.questions);
    const paintSummary = () => {
      const p = app.store.get();
      const known = qs.filter((q) => p.study[q.id] === "kan").length;
      summary.textContent = sv.study.known(known, qs.length);
      meter.set(qs.length ? (known / qs.length) * 100 : 0);
    };

    const item = (q: StudyQuestion) => {
      const bodyId = `sq-body-${q.id}`;
      const headId = `sq-head-${q.id}`;
      const status = h("span", { class: "sk-studyq__status" });
      const paintStatus = () => {
        const v = app.store.get().study[q.id];
        replace(
          status,
          v === "kan"
            ? h("span", { class: "sk-tag sk-tag--accent" }, icon("check", 16), sv.study.statusKnown)
            : v === "inte-an"
              ? h("span", { class: "sk-tag" }, sv.study.statusNotYet)
              : null,
        );
      };
      const head = h(
        "button",
        { class: "sk-lesson__head", type: "button", id: headId, "aria-expanded": "false", "aria-controls": bodyId },
        h("span", { class: "sk-numcircle sk-num", "aria-hidden": "true" }, String(q.n)),
        h("span", { class: "sk-lesson__titlewrap" },
          h("span", { class: "sk-visually-hidden" }, `${sv.study.question(q.n)}: `),
          h("span", { class: "sk-lesson-title" }, app.mdInline(q.q)),
          status,
        ),
        h("span", { class: "sk-lesson__chev", "aria-hidden": "true" }, icon("chevron", 18)),
      );
      const body = h(
        "div",
        { class: "sk-lesson__body", id: bodyId, role: "region", "aria-labelledby": headId, hidden: true },
        q.level ? h("div", { class: "sk-tagrow" }, levelTag(q.level)) : null,
        answerArea(app, q, {
          prefix: "sq",
          onGrade: (v) => {
            save(q, v);
            paintStatus();
            paintSummary();
          },
        }),
      );
      head.addEventListener("click", () => {
        const open = body.hidden;
        body.hidden = !open;
        head.setAttribute("aria-expanded", String(open));
      });
      paintStatus();
      return h("li", { class: "sk-card sk-lesson", "data-study": q.id }, h("h3", { class: "sk-lesson-heading" }, head), body);
    };

    // Consecutive questions with the same `group` share a heading; questions without one are listed as is.
    const runs: { group?: string; qs: StudyQuestion[] }[] = [];
    for (const q of qs) {
      const last = runs[runs.length - 1];
      if (last && last.group === q.group) last.qs.push(q);
      else runs.push({ group: q.group, qs: [q] });
    }
    const lists = runs.map((run, i) => {
      const list = h("ol", { class: "sk-plainlist sk-stack" }, run.qs.map(item));
      if (!run.group) return list;
      const id = `sq-group-${exam.id}-${i}`;
      return h("section", { class: "sk-stack", "aria-labelledby": id, "data-study-group": "" }, h("h2", { class: "sk-heading", id }, run.group), list);
    });

    const quizBtn = h("button", { class: "sk-btn sk-btn--primary", type: "button", "data-study-quiz-start": "", onclick: () => renderQuiz(true) }, icon("shuffle", 18), sv.study.quizMe);
    paintSummary();
    replace(
      root,
      h("section", { class: "sk-card sk-stack" }, summary, meter.el, h("p", { class: "sk-muted" }, sv.study.intro),
        h("div", { class: "sk-btnrow" },
          quizBtn,
          h("button", { class: "sk-btn", type: "button", "data-print-button": "fragor", onclick: () => printView("fragor") }, icon("print", 18), sv.print.button),
        ),
      ),
      lists,
    );
    if (focusQuizButton) quizBtn.focus();
  }

  function renderQuiz(focus: boolean): void {
    const order = studyQuizOrder(qs, app.store.get());
    let i = 0;
    let knew = 0;
    const exit = h("button", { class: "sk-btn", type: "button", "data-study-quiz-exit": "", onclick: () => renderList(true) }, icon("x", 18), sv.study.quizExit);

    const show = (moveFocus: boolean) => {
      if (i >= order.length) {
        finish();
        return;
      }
      const q = order[i];
      const titleId = `sqq-title-${q.id}`;
      const title = h("h2", { class: "sk-title", id: titleId, tabindex: "-1" }, app.mdInline(q.q));
      const group = q.group ? h("p", { class: "sk-eyebrow", "data-study-quiz-group": "", hidden: true }, q.group) : null;
      const next = h("button", { class: "sk-btn", type: "button", "data-study-quiz-skip": "", onclick: () => advance() }, sv.study.quizSkip, icon("right", 18));
      const advance = () => {
        i++;
        show(true);
      };
      replace(
        root,
        h("div", { class: "sk-sectionhead" }, h("p", { class: "sk-heading sk-num", "data-study-quiz-counter": "", "aria-live": "polite" }, sv.study.quizOf(i + 1, order.length)), exit),
        h("section", { class: "sk-card sk-stack", "aria-labelledby": titleId, "data-study-quiz": q.id },
          group,
          title,
          q.level ? h("div", { class: "sk-tagrow" }, levelTag(q.level)) : null,
          answerArea(app, q, {
            prefix: "sqq",
            gradeAfterModel: true,
            onReveal: () => {
              if (group) group.hidden = false;
            },
            onGrade: (v) => {
              save(q, v);
              if (v === "kan") knew++;
              advance();
            },
          }),
          h("div", { class: "sk-btnrow" }, next),
        ),
      );
      if (moveFocus) {
        window.scrollTo(0, 0);
        title.focus({ preventScroll: true });
      }
    };

    const finish = () => {
      const title = h("h2", { class: "sk-title", tabindex: "-1" }, sv.study.quizDone(knew, order.length));
      replace(
        root,
        h("section", { class: "sk-card sk-stack", "data-study-quiz-done": "" },
          title,
          h("p", { class: "sk-muted" }, sv.study.quizDoneText),
          h("div", { class: "sk-btnrow" },
            h("button", { class: "sk-btn sk-btn--primary", type: "button", onclick: () => renderList(true) }, sv.study.quizToList),
            h("button", { class: "sk-btn", type: "button", onclick: () => renderQuiz(true) }, icon("shuffle", 18), sv.study.quizAgain),
          ),
        ),
      );
      window.scrollTo(0, 0);
      title.focus({ preventScroll: true });
    };
    show(focus);
  }

  if (startQuiz && qs.length) renderQuiz(false);
  else renderList();
  return root;
}
