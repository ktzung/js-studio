import { basicSetup } from "codemirror";
import { EditorState } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { indentWithTab, isolateHistory } from "@codemirror/commands";
import { javascript, javascriptLanguage } from "@codemirror/lang-javascript";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import {
  syntaxHighlighting,
  HighlightStyle,
  indentUnit,
} from "@codemirror/language";
import { tags, highlightTree, tagHighlighter } from "@lezer/highlight";
const staticHighlighter = tagHighlighter([
  { tag: [tags.keyword, tags.modifier], class: "js-keyword" },
  { tag: [tags.string, tags.attributeValue], class: "js-string" },
  { tag: [tags.number, tags.bool], class: "js-number" },
  {
    tag: [tags.function(tags.variableName), tags.function(tags.propertyName)],
    class: "js-function",
  },
  { tag: [tags.className, tags.tagName], class: "js-type" },
  { tag: tags.comment, class: "js-comment" },
]);
export function highlightCode(target, source) {
  target.replaceChildren();
  let position = 0;
  highlightTree(
    javascriptLanguage.parser.parse(source),
    staticHighlighter,
    (from, to, classes) => {
      if (from > position)
        target.append(document.createTextNode(source.slice(position, from)));
      const span = document.createElement("span");
      span.className = classes;
      span.textContent = source.slice(from, to);
      target.append(span);
      position = to;
    },
  );
  if (position < source.length)
    target.append(document.createTextNode(source.slice(position)));
}
const style = HighlightStyle.define([
  { tag: [tags.keyword, tags.modifier], color: "#c6a7f5" },
  { tag: [tags.string, tags.attributeValue], color: "#a8d999" },
  { tag: [tags.number, tags.bool], color: "#eead78" },
  {
    tag: [tags.function(tags.variableName), tags.function(tags.propertyName)],
    color: "#f2d282",
  },
  { tag: [tags.tagName, tags.className], color: "#85c7e8" },
  { tag: tags.comment, color: "#8195a7" },
  { tag: tags.attributeName, color: "#b8d8f0" },
  { tag: tags.operator, color: "#89d0d0" },
]);
const theme = EditorView.theme(
  {
    "&": {
      height: "100%",
      background: "#182633",
      color: "#e4edf6",
      fontSize: "var(--editor-font-size, 14px)",
    },
    ".cm-content": {
      fontFamily: "var(--mono)",
      padding: "16px 0",
      minHeight: "100%",
    },
    ".cm-scroller": {
      fontFamily: "var(--mono)",
      lineHeight: "1.75",
      overflow: "auto",
    },
    ".cm-gutters": {
      background: "#15212c",
      color: "#8195a7",
      borderRight: "1px solid #2b3d4c",
    },
    ".cm-activeLine,.cm-activeLineGutter": { background: "#233747" },
    ".cm-cursor": { borderLeftColor: "#ffd166" },
    "&.cm-focused .cm-selectionBackground, ::selection": {
      background: "#3c5369",
    },
    ".cm-line": { padding: "0 15px" },
    ".cm-tooltip": {
      background: "#223747",
      color: "#e4edf6",
      border: "1px solid #53677c",
    },
  },
  { dark: true },
);
export function createEditor(
  host,
  files,
  onChange,
  onRun,
  { readOnly = false, onTerm = null, onFormat = null } = {},
) {
  let language = "js",
    states = {},
    view,
    sync = false;
  const lang = { js: javascript(), html: html(), css: css() };
  const create = (type, text) =>
    EditorState.create({
      doc: text,
      extensions: [
        EditorState.readOnly.of(readOnly),
        EditorView.editable.of(!readOnly),
        basicSetup,
        lang[type],
        theme,
        syntaxHighlighting(style),
        indentUnit.of("  "),
        EditorView.lineWrapping,
        EditorView.contentAttributes.of({
          "aria-label": "Mã " + type.toUpperCase(),
          spellcheck: "false",
        }),
        keymap.of([
          indentWithTab,
          {
            key: "Alt-Shift-f",
            run: () => {
              if (!onFormat) return false;
              onFormat();
              return true;
            },
          },
          {
            key: "Mod-Enter",
            run: () => {
              onRun();
              return true;
            },
          },
        ]),
        EditorView.updateListener.of((u) => {
          states[type] = u.state;
          if (u.docChanged && !sync) onChange(type, u.state.doc.toString());
        }),
        EditorView.domEventHandlers({
          click(event, current) {
            if (!onTerm || !event.altKey) return false;
            const position = current.posAtCoords({
              x: event.clientX,
              y: event.clientY,
            });
            const word =
              position === null ? null : current.state.wordAt(position);
            if (word) onTerm(current.state.sliceDoc(word.from, word.to));
            return false;
          },
        }),
        EditorState.transactionFilter.of((tr) =>
          tr.newDoc.length > 60000 ? [] : tr,
        ),
      ],
    });
  for (const type of Object.keys(lang))
    states[type] = create(type, files[type] || "");
  view = new EditorView({ state: states.js, parent: host });
  return {
    reveal(type, query) {
      this.select(type);
      const position = view.state.doc.toString().indexOf(query);
      if (position < 0) return false;
      view.dispatch({
        selection: { anchor: position, head: position + query.length },
        scrollIntoView: true,
      });
      return true;
    },
    get: () =>
      Object.fromEntries(
        Object.keys(states).map((k) => [k, states[k].doc.toString()]),
      ),
    select(type) {
      states[language] = view.state;
      language = type;
      view.setState(states[type]);
      view.focus();
    },
    set(type, text) {
      states[type] = create(type, text);
      if (language === type) {
        sync = true;
        view.setState(states[type]);
        sync = false;
      }
      onChange(type, text);
    },
    replace(type, text) {
      if (type === language) {
        const anchor = Math.min(view.state.selection.main.anchor, text.length);
        view.dispatch({
          changes: { from: 0, to: view.state.doc.length, insert: text },
          selection: { anchor },
          annotations: isolateHistory.of("full"),
        });
      } else {
        states[type] = states[type].update({
          changes: { from: 0, to: states[type].doc.length, insert: text },
          annotations: isolateHistory.of("full"),
        }).state;
        onChange(type, text);
      }
    },
    get language() {
      return language;
    },
    destroy() {
      view.destroy();
    },
  };
}
