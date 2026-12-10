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
    printWidth: 88,
    htmlWhitespaceSensitivity: "ignore",
  });
