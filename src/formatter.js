import { format } from "prettier/standalone";
import babel from "prettier/plugins/babel";
import estree from "prettier/plugins/estree";
import html from "prettier/plugins/html";
import postcss from "prettier/plugins/postcss";
export const formatCode = (source, language) =>
  format(source, {
    parser: language === "js" ? "babel" : language === "html" ? "html" : "css",
    plugins: [babel, estree, html, postcss],
    tabWidth: 2,
    printWidth: 80,
    htmlWhitespaceSensitivity: "ignore",
  });
export async function formatFiles(files) {
  const entries = await Promise.all(
    ["html", "css", "js"].map(async (language) => [
      language,
      (await formatCode(files[language] || "", language)).trimEnd(),
    ]),
  );
  return Object.fromEntries(entries);
}
const lessons = new WeakMap();
export function formatLesson(lesson) {
  if (!lessons.has(lesson))
    lessons.set(
      lesson,
      (async () => {
        const files = await formatFiles({
          html: lesson.html,
          css: lesson.css || "",
          js: lesson.js,
        });
        const [starterCode, brokenCode] = await Promise.all(
          [lesson.starterCode, lesson.brokenCode].map(async (source) =>
            (await formatCode(source, "js")).trimEnd(),
          ),
        );
        return { ...lesson, ...files, starterCode, brokenCode };
      })(),
    );
  return lessons.get(lesson);
}
