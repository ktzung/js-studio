import { parser } from "@lezer/javascript";

// Instrument parsed statements, never strings or comments containing "while".
export function instrument(source, guard = "__studioTick") {
  if (source.length > 60000) throw new Error("Mỗi tệp JS tối đa 60.000 ký tự.");
  const tree = parser.parse(source),
    insertions = [];
  tree.iterate({
    enter(node) {
      if (node.type.isError)
        throw new Error(
          "Cú pháp JavaScript chưa hợp lệ gần vị trí " + node.from + ".",
        );
      const n = node.node;
      if (["ImportDeclaration", "ExportDeclaration"].includes(n.name))
        throw new Error(
          "Studio chạy script trong trình duyệt. Hãy bỏ import/export ở ví dụ này.",
        );
      const children = [];
      for (let c = n.firstChild; c; c = c.nextSibling) children.push(c);
      let body;
      if (["ForStatement", "WhileStatement"].includes(n.name))
        body = children.at(-1);
      if (n.name === "DoStatement") body = children[1];
      const fn = [
        "FunctionDeclaration",
        "FunctionExpression",
        "ArrowFunction",
        "MethodDeclaration",
      ].includes(n.name);
      if (fn) body = children.find((c) => c.name === "Block");
      if (fn && n.name === "ArrowFunction" && !body) {
        const expression = children.at(-1);
        insertions.push(
          { at: expression.from, text: "(" + guard + "()," },
          { at: expression.to, text: ")" },
        );
      }
      if (body) {
        if (body.name === "Block") {
          let at = body.from + 1;
          // Keep function directive prologues such as 'use strict' effective.
          if (fn) {
            for (let c = body.firstChild?.nextSibling; c; c = c.nextSibling) {
              if (["LineComment", "BlockComment"].includes(c.name)) continue;
              if (
                c.name === "ExpressionStatement" &&
                c.firstChild?.name === "String"
              )
                at = c.to;
              else break;
            }
          }
          insertions.push({ at, text: ";" + guard + "();" });
        } else {
          insertions.push(
            { at: body.from, text: "{" + guard + "();" },
            { at: body.to, text: "}" },
          );
        }
      }
    },
  });
  // Insertion order at identical offsets preserves nested statement braces.
  insertions.sort((a, b) => b.at - a.at);
  for (const i of insertions)
    source = source.slice(0, i.at) + i.text + source.slice(i.at);
  return source;
}
