export function draftKey(id, mode) {
  return `js-studio-draft-v2:${id}:${mode}`;
}
export function readDraft(storage, id, mode) {
  try {
    const saved = JSON.parse(storage.getItem(draftKey(id, mode)) || "null");
    if (
      saved?.version !== 1 ||
      !["html", "css", "js"].every(
        (k) =>
          typeof saved.files?.[k] === "string" &&
          saved.files[k].length <= 60000,
      )
    )
      return null;
    return saved;
  } catch {
    return null;
  }
}
export function writeDraft(storage, id, mode, files, assisted = false) {
  if (
    !["html", "css", "js"].every(
      (k) => typeof files[k] === "string" && files[k].length <= 60000,
    )
  )
    return false;
  try {
    storage.setItem(
      draftKey(id, mode),
      JSON.stringify({
        version: 1,
        files,
        assisted,
        date: new Date().toISOString(),
      }),
    );
    return true;
  } catch {
    return false;
  }
}
export function domChanges(before, after) {
  const key = (n) => n.uid ?? n.selector;
  const old = new Map(before.map((n) => [key(n), n])),
    next = new Map(after.map((n) => [key(n), n]));
  const signature = (n) =>
    JSON.stringify([n.tag, n.id, n.text, n.attrs, n.classes, n.state]);
  return {
    created: after.filter((n) => !old.has(key(n))),
    updated: after.filter(
      (n) => old.has(key(n)) && signature(old.get(key(n))) !== signature(n),
    ),
    deleted: before.filter((n) => !next.has(key(n))),
  };
}
export function codeSections(source) {
  const starts = [1, 2, 3].map((n) =>
    source.search(new RegExp(`//\\s*STEP\\s*${n}\\s*:`, "i")),
  );
  return starts.map((position, i) =>
    position < 0
      ? ""
      : source
          .slice(position, starts[i + 1] >= 0 ? starts[i + 1] : source.length)
          .trim(),
  );
}
