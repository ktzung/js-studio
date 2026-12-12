import { PROBLEMS as FIRST } from "./part-a.js";
import { PROBLEMS as SECOND } from "./part-b.js";
export const PROBLEMS = [...FIRST, ...SECOND].sort(
  (a, b) => a.number - b.number,
);
export const LEVELS = [
  "DOM Playground",
  "CRUD Foundation",
  "CRUD Collection",
  "CRUD with Logic",
  "CRUD Components",
  "From DOM to Data",
];
export const MODES = [
  {
    id: "explore",
    title: "Khám phá",
    english: "Explore",
    description: "Thử sản phẩm trước khi đọc mã.",
  },
  {
    id: "guided",
    title: "Hướng dẫn",
    english: "Guided",
    description: "Theo dõi SELECT → LISTEN → HANDLE.",
  },
  {
    id: "practice",
    title: "Thực hành",
    english: "Practice",
    description: "Hoàn thiện mã khởi đầu và kiểm tra hành vi.",
  },
  {
    id: "challenge",
    title: "Thử thách",
    english: "Challenge",
    description: "Tự xây dựng từ yêu cầu và tiêu chí.",
  },
  {
    id: "review",
    title: "Ôn tập",
    english: "Review",
    description: "Dự đoán, ghép nối, sắp xếp và sửa lỗi.",
  },
];
