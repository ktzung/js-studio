export function mergeProgress(current, incoming, validIDs) {
  if (
    incoming?.version !== 1 ||
    !Array.isArray(incoming.done) ||
    !Array.isArray(incoming.assisted) ||
    incoming.done.length > 500 ||
    incoming.assisted.length > 500 ||
    incoming.done.some((id) => !validIDs.has(id)) ||
    incoming.assisted.some((id) => !validIDs.has(id))
  )
    throw new Error("Tệp không đúng định dạng tiến độ JS Studio.");
  const validAttempt = (x) =>
    x &&
    ["olympia", "millionaire", "rescue"].includes(x.mode) &&
    Number.isFinite(x.score) &&
    x.score >= -1000 &&
    x.score <= 100000 &&
    Number.isInteger(x.answered) &&
    x.answered >= 0 &&
    x.answered <= 30 &&
    typeof x.date === "string" &&
    Number.isFinite(Date.parse(x.date));
  if (
    incoming.attempts !== undefined &&
    (!Array.isArray(incoming.attempts) ||
      incoming.attempts.length > 100 ||
      incoming.attempts.some((x) => !validAttempt(x)))
  )
    throw new Error("Lịch sử lượt chơi trong tệp không hợp lệ.");
  const attempts = [...current.attempts, ...(incoming.attempts || [])]
    .filter(validAttempt)
    .map((x) => ({
      mode: x.mode,
      date: x.date,
      score: x.score,
      answered: x.answered,
    }));
  return {
    version: 1,
    done: [...new Set([...current.done, ...incoming.done])],
    assisted: [...new Set([...current.assisted, ...incoming.assisted])],
    attempts: [
      ...new Map(
        attempts.map((x) => [x.mode + "|" + x.date + "|" + x.score, x]),
      ).values(),
    ]
      .sort((a, b) => Date.parse(a.date) - Date.parse(b.date))
      .slice(-20),
  };
}
