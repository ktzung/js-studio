export function formatConsoleValue(value) {
  try {
    if (typeof Element !== "undefined" && value instanceof Element)
      return (
        "<" +
        value.tagName.toLowerCase() +
        (value.id ? "#" + value.id : "") +
        ">"
      );
    if (typeof value === "number")
      return Object.is(value, -0) ? "-0" : String(value);
    if (typeof value === "bigint") return String(value) + "n";
    if (value === undefined) return "undefined";
    if (
      typeof value === "string" ||
      typeof value === "boolean" ||
      typeof value === "symbol"
    )
      return String(value);
    return JSON.stringify(value) ?? String(value);
  } catch {
    try {
      return String(value);
    } catch {
      return "[Giá trị không thể hiển thị]";
    }
  }
}
