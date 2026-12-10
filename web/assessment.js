export const TOTAL = 30;
export const LADDER = [
  100, 150, 200, 250, 300, 400, 500, 650, 800, 1000, 1200, 1500, 2000, 2500,
  3000, 4000, 5000, 6500, 8000, 10000, 12000, 15000, 20000, 25000, 30000, 40000,
  50000, 65000, 80000, 100000,
];
export const roundOf = (i) => (i < 6 ? 0 : i < 14 ? 1 : i < 22 ? 2 : 3);
export const safetyScore = (i) => (i >= 20 ? 10000 : i >= 10 ? 1000 : 0);
export function shuffle(items, rng = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
export function planQuestions(
  bank,
  { focus = "all", codeOnly = false } = {},
  rng = Math.random,
) {
  const used = new Set(),
    counts = {},
    result = [];
  for (const level of [1, 2, 3])
    for (let i = 0; i < 10; i++) {
      const candidates = bank.filter(
        (q) =>
          q.level === level &&
          (focus === "all" || q.topic === focus) &&
          (!codeOnly || q.code) &&
          !used.has(q.id),
      );
      if (!candidates.length)
        throw new Error(
          "Không đủ 30 câu trong bộ lọc. Hãy chọn Tổng hợp hoặc bỏ Chỉ câu có mã.",
        );
      const min = Math.min(...candidates.map((q) => counts[q.topic] || 0));
      const q = shuffle(
        candidates.filter((q) => (counts[q.topic] || 0) === min),
        rng,
      )[0];
      used.add(q.id);
      counts[q.topic] = (counts[q.topic] || 0) + 1;
      result.push(q);
    }
  return result;
}
export function planRepairs(tasks, rng = Math.random) {
  if (tasks.length < 30) throw new Error("Cần ít nhất 30 nhiệm vụ.");
  return shuffle(tasks, rng).slice(0, 30);
}
export function olympiaPoints(
  index,
  correct,
  { risk = false, seconds = 0, untimed = false } = {},
) {
  const round = roundOf(index);
  if (round === 3 && risk) return correct ? 60 : -30;
  return correct
    ? [10, 20, 10 + (untimed ? 0 : Math.min(10, Math.floor(seconds / 2))), 30][
        round
      ]
    : 0;
}
export const rescuePoints = (mistakes, hint, revealed) =>
  revealed ? 0 : Math.max(40, 100 - mistakes * 10 - (hint ? 20 : 0));
