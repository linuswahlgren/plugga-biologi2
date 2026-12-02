/**
 * Spaced repetition with five Leitner boxes (BUILD.md §4.5). Intervals 0, 1, 3, 7 and 16 days.
 * Every card starts in box 1. "Jag kan den" moves a card that is due (or new) up one box and sets its
 * due date; a card that is not due keeps its box and date, so a card moves up at most one box a day.
 * "Behöver öva" sends it back to box 1, due today. A card "sitter" in box 3 or higher.
 *
 * An upcoming exam brings its cards back once before it (dueDate). The saved progress always holds the
 * ordinary schedule: the exam only changes how it is read, so nothing needs resetting afterwards.
 */
import type { Box, CardState } from "./store/progress.ts";
import { addDays } from "./format.ts";

export const INTERVALS: Record<Box, number> = { 1: 0, 2: 1, 3: 3, 4: 7, 5: 16 };

/** A card that would come back too late for the exam is spread over this many days before it. */
export const EXAM_WINDOW = 3;

/** What the schedule needs to know about a card: its id and the date of its upcoming exam, if any. */
export interface ScheduledCard {
  id: string;
  examDate?: string;
}

/**
 * The day a card is due. A card of an upcoming exam that would return on the exam day or later comes
 * back on one of the last EXAM_WINDOW days before it (spread by id), unless it moved up in those days.
 */
export function dueDate(state: CardState, card: ScheduledCard, today: string): string {
  const exam = card.examDate;
  if (!exam || today >= exam || state.due < exam) return state.due;
  // rateCard always sets due = the day of the step + the box's interval.
  const last = addDays(state.due, -INTERVALS[state.box]);
  const start = addDays(exam, -EXAM_WINDOW);
  if (last >= start) return state.due;
  const spread = [...card.id].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % EXAM_WINDOW;
  return addDays(start, spread);
}

export function isDue(state: CardState | undefined, card: ScheduledCard, today: string): boolean {
  return !!state && dueDate(state, card, today) <= today;
}

/** `due` is the day the card was due (dueDate), which an upcoming exam can move. */
export function rateCard(prev: CardState | undefined, known: boolean, today: string, due = prev?.due): CardState {
  const seen = (prev?.seen ?? 0) + 1;
  if (!known) return { box: 1, due: today, seen };
  if (prev && due && due > today) return { ...prev, seen };
  const box = Math.min(5, (prev?.box ?? 1) + 1) as Box;
  return { box, due: addDays(today, INTERVALS[box]), seen };
}
