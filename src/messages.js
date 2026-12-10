const str = (value, max = 2500) =>
  typeof value === "string" ? value.slice(0, max) : "";
export function cleanMessage(type, data) {
  if (type === "dom")
    return Array.isArray(data)
      ? data.slice(0, 100).map((n) => ({
          tag: /^[a-z][a-z0-9-]*$/.test(n?.tag) ? n.tag.slice(0, 40) : "node",
          id: str(n?.id, 100),
          selector: str(n?.selector, 700),
          classes: Array.isArray(n?.classes)
            ? n.classes
                .filter((x) => typeof x === "string")
                .slice(0, 10)
                .map((x) => x.slice(0, 80))
            : [],
          depth: Math.min(
            8,
            Math.max(
              0,
              Number.isFinite(Number(n?.depth)) ? Number(n.depth) : 0,
            ),
          ),
          text: str(n?.text, 100),
          attrs: str(n?.attrs, 500),
        }))
      : [];
  if (type === "console")
    return {
      level: ["log", "info", "warn", "error", "table"].includes(data?.level)
        ? data.level
        : "log",
      text: str(data?.text),
    };
  if (type === "event")
    return {
      type: str(data?.type, 20),
      target: str(data?.target, 150),
      path: str(data?.path, 700),
      key: str(data?.key, 30),
      value: str(data?.value, 100),
    };
  if (type === "runtime-error") return str(data);
  if (type === "ready") return {};
  if (type === "tests")
    return Array.isArray(data)
      ? data
          .slice(0, 30)
          .map((r) => ({
            name: str(r?.name, 200),
            pass: r?.pass === true,
            error: r?.error ? str(r.error, 1000) : null,
          }))
      : [];
  return null;
}
