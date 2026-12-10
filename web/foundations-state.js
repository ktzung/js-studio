import { shuffle } from "./assessment.js";
export function createStudyState(lesson, rng = Math.random) {
  return {
    answers: lesson.checks.map(() => null),
    orders: lesson.checks.map((q) =>
      shuffle(
        q.options.map((text, i) => ({ text, original: i })),
        rng,
      ),
    ),
    assisted: false,
  };
}
export function answerStudyQuestion(lesson, state, index, option) {
  if (
    !Number.isInteger(index) ||
    !Number.isInteger(option) ||
    !lesson.checks[index] ||
    state.answers[index] !== null ||
    option < 0 ||
    option >= lesson.checks[index].options.length
  )
    return false;
  state.answers[index] = option;
  return true;
}
export const studyComplete = (lesson, state) =>
  lesson.checks.length > 0 &&
  lesson.checks.every((q, i) => state.answers[i] === q.answer);
export function retryStudyQuestion(lesson, state, index) {
  if (
    lesson.checks[index] &&
    state.answers[index] !== lesson.checks[index].answer
  )
    state.answers[index] = null;
}
