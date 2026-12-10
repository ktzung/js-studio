import { LESSONS as FIRST } from "./foundations/part-a.js";
import { LESSONS as SECOND } from "./foundations/part-b.js";

// Group by consecutive learning stages so the library preserves the chapter order.
const stage = (order) =>
  order <= 6
    ? "Khởi đầu"
    : order <= 11
      ? "Luồng điều khiển"
      : order <= 16
        ? "Dữ liệu & hàm"
        : order <= 25
          ? "Làm chủ JavaScript"
          : "Kết nối DOM";
export const FOUNDATIONS = [...FIRST, ...SECOND]
  .sort((a, b) => a.order - b.order)
  .map((lesson) => ({ ...lesson, group: stage(lesson.order) }));
export const FOUNDATION_GROUPS = [
  "Khởi đầu",
  "Luồng điều khiển",
  "Dữ liệu & hàm",
  "Làm chủ JavaScript",
  "Kết nối DOM",
];
export const FOUNDATION_HTML = `<section class="card">
  <h2 id="title">Nhà sách Sao Mai</h2>
  <button id="action">Thử tương tác</button>
  <input id="name" value="An" aria-label="Tên bạn đọc">
  <ul id="list">
    <li>Dế Mèn</li>
    <li>Mắt biếc</li>
  </ul>
  <output id="result"></output>
  <form id="demo-form">
    <input name="reader" value="Linh" aria-label="Thành viên">
    <button>Gửi</button>
  </form>
</section>`;
export const PREREQUISITES = {
  basics: [
    "f-types",
    "f-numbers",
    "f-operators",
    "f-conditionals",
    "f-arrays",
    "f-functions",
  ],
  select: ["f-objects", "f-dom"],
  mutate: ["f-strings", "f-objects", "f-render"],
  nodes: ["f-arrays", "f-loops", "f-dom", "f-render"],
  events: ["f-functions", "f-scope", "f-closure", "f-events"],
  forms: ["f-types", "f-operators", "f-conditionals", "f-events"],
  state: [
    "f-arrays",
    "f-objects",
    "f-higher-order",
    "f-json",
    "f-storage",
    "f-render",
  ],
  async: ["f-functions", "f-errors", "f-promises"],
};
export const REFERENCE_URL =
  "https://github.com/Asabeneh/30-Days-Of-JavaScript";
