import { formatConsoleValue } from "./console-format.js";
import { instrument } from "./instrument.js";
import { cleanMessage } from "./messages.js";
import { installProblemRuntime } from "./problem-runtime.js";
import { installMockAPI } from "./mock-api.js";
export const BASE_CSS = `*{box-sizing:border-box}body{margin:0;padding:24px;font:16px/1.6 'Be Vietnam Pro',system-ui,sans-serif;color:#243449;background:#f8fafc}h1,h2,h3,p{margin:0 0 14px}h1,h2{font-size:24px}button,input,select,textarea{font:inherit}button{cursor:pointer;background:#f4c454;color:#29313c;border:1px solid #bd8a1c;border-radius:8px;padding:9px 15px;margin:4px}button:disabled{opacity:.5;cursor:default}input,select,textarea{border:1px solid #adbccf;border-radius:7px;padding:9px;margin:4px;max-width:100%}label{display:block;margin:8px 0}ul,ol{padding-left:25px}li{margin:8px 0}.card,.panel{background:white;border:1px solid #d4dfeb;border-radius:12px;padding:18px;margin:10px 0}.active,.selected{background:#fff0be;border-color:#ae7c14}.done{text-decoration:line-through;color:#657083}.error{color:#a52c35}.success{color:#126045}.hidden,[hidden]{display:none!important}output{display:inline-block;font-weight:700;padding:8px}a{color:#1d5791}:focus-visible{outline:3px solid #3376b7;outline-offset:2px}`;

// Serialized into an opaque-origin iframe. It holds no parent privileges or credentials.
function bootstrap(config, stringify, installProblemRuntime, installMockAPI) {
  const { token, tests } = config;
  const send = (type, data) =>
    parent.postMessage({ studio: true, token, type, data }, "*");
  const find = Document.prototype.querySelector;
  const findAll = Document.prototype.querySelectorAll;
  const logs = [],
    runtimeErrors = [],
    memory = new Map();
  window.studioStorage = {
    getItem: (k) => memory.get(String(k)) ?? null,
    setItem: (k, v) => memory.set(String(k), String(v)),
    removeItem: (k) => memory.delete(String(k)),
    clear: () => memory.clear(),
    get length() {
      return memory.size;
    },
  };
  const books = [
    { id: 1, title: "Dế Mèn phiêu lưu ký", price: 65000 },
    { id: 2, title: "Tôi thấy hoa vàng trên cỏ xanh", price: 92000 },
    { id: 3, title: "Mắt biếc", price: 78000 },
  ];
  window.studioFetch = (url, options = {}) =>
    new Promise((resolve, reject) => {
      const abort = () => {
        clearTimeout(timer);
        reject(new DOMException("Đã hủy yêu cầu", "AbortError"));
      };
      const timer = setTimeout(() => {
        options.signal?.removeEventListener("abort", abort);
        if (url === "/error") {
          reject(new Error("Mất kết nối mô phỏng"));
          return;
        }
        const status = url === "/books" ? 200 : 404,
          payload = url === "/books" ? books : { message: "Không tìm thấy" };
        resolve({
          status,
          ok: status === 200,
          json: async () => JSON.parse(JSON.stringify(payload)),
        });
      }, 200);
      if (options.signal?.aborted) abort();
      else options.signal?.addEventListener("abort", abort, { once: true });
    });
  for (const level of ["log", "info", "warn", "error", "table"])
    console[level] = (...args) => {
      const text = args.map(stringify).join(" ").slice(0, 2500);
      logs.push(text);
      if (logs.length < 101) send("console", { level, text });
    };
  let ticks = 0;
  window[config.guard] = () => {
    if (++ticks > 60000)
      throw new Error(
        "Đã dừng vì vượt 60.000 bước. Hãy kiểm tra điều kiện kết thúc vòng lặp hoặc đệ quy.",
      );
  };
  window.addEventListener("error", (e) => {
    runtimeErrors.push(e.message);
    send("console", {
      level: "error",
      text: e.message + (e.lineno ? " · dòng " + e.lineno : ""),
    });
    send("runtime-error", e.message);
  });
  window.addEventListener("unhandledrejection", (e) => {
    runtimeErrors.push(String(e.reason?.message || e.reason));
    send("console", {
      level: "error",
      text: String(e.reason?.message || e.reason),
    });
    send("runtime-error", String(e.reason?.message || e.reason));
  });
  const label = (n) =>
    n?.tagName
      ? n.tagName.toLowerCase() +
        (n.id ? "#" + n.id : "") +
        (n.classList?.length ? "." + [...n.classList].join(".") : "")
      : "";
  for (const name of ["click", "input", "change", "submit", "keydown"])
    document.addEventListener(
      name,
      (e) => {
        send("event", {
          type: name,
          target: label(e.target),
          path: e
            .composedPath()
            .filter((n) => n instanceof Element)
            .map(label)
            .join(" → "),
          key: e.key || "",
          value: e.target.value?.slice?.(0, 80) || "",
        });
        if (config.trace) setTimeout(snapshot, 0);
      },
      true,
    );
  let scheduled = false;
  const nodeIds = new WeakMap();
  let nextNodeId = 1;
  const snapshot = () => {
    scheduled = false;
    const nodes = [];
    if (config.trace) {
      const body = document.body;
      const uid =
        nodeIds.get(body) || (nodeIds.set(body, nextNodeId), nextNodeId++);
      nodes.push({
        tag: "body",
        id: body.id,
        selector: "body",
        classes: [...body.classList],
        depth: 0,
        text: "",
        attrs: "",
        uid,
        state: body.getAttribute("style") || "",
      });
    }
    function walk(n, depth, path = "body") {
      if (nodes.length >= 100 || depth > 8) return;
      for (const [index, c] of [...n.children].entries()) {
        if (["SCRIPT", "STYLE"].includes(c.tagName)) continue;
        const selector =
          path +
          " > " +
          c.tagName.toLowerCase() +
          ":nth-child(" +
          (index + 1) +
          ")";
        nodes.push({
          tag: c.tagName.toLowerCase(),
          id: c.id,
          selector,
          classes: [...c.classList],
          depth,
          text: [...c.childNodes]
            .filter((x) => x.nodeType === 3)
            .map((x) => x.textContent.trim())
            .join(" ")
            .slice(0, 90),
          attrs: [...c.attributes]
            .filter((a) => !["class", "id", "style", "nonce"].includes(a.name))
            .slice(0, 5)
            .map((a) => a.name + '="' + a.value.slice(0, 60) + '"')
            .join(" "),
          ...(config.trace
            ? {
                uid:
                  nodeIds.get(c) || (nodeIds.set(c, nextNodeId), nextNodeId++),
                state: [
                  c.getAttribute("style") || "",
                  c.value ?? "",
                  c.checked ?? "",
                  c.hidden,
                ].join(" | "),
              }
            : {}),
        });
        walk(c, depth + 1, selector);
      }
    }
    walk(document.body, config.trace ? 1 : 0);
    send("dom", nodes);
  };
  new MutationObserver(() => {
    if (!scheduled) {
      scheduled = true;
      setTimeout(snapshot, 35);
    }
  }).observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    characterData: true,
  });
  window.addEventListener("message", (e) => {
    if (e.source !== parent || e.data?.token !== token) return;
    if (e.data.type === "inspect") {
      try {
        const n = find.call(document, e.data.selector);
        n?.scrollIntoView({ block: "center" });
        if (n) {
          n.animate(
            [
              { outline: "3px solid #236ab1" },
              { outline: "3px solid transparent" },
            ],
            { duration: 900 },
          );
        }
      } catch {}
    }
  });
  const wait = (ms) =>
    new Promise((r) => setTimeout(r, Math.min(2000, Math.max(0, ms))));
  function check(e) {
    const nodes = [...findAll.call(document, e.selector)];
    if (e.count !== undefined && nodes.length !== e.count)
      return "Số phần tử: cần " + e.count + ", nhận " + nodes.length;
    if (e.count === 0) return null;
    if (!nodes.length) return "Không tìm thấy " + e.selector;
    for (const n of nodes) {
      if (e.text !== undefined && n.textContent.trim() !== String(e.text))
        return (
          "Nội dung cần “" +
          e.text +
          "”, nhận “" +
          n.textContent.trim().slice(0, 100) +
          "”"
        );
      if (e.includes !== undefined && !n.textContent.includes(e.includes))
        return "Thiếu nội dung “" + e.includes + "”";
      if (e.value !== undefined && n.value !== String(e.value))
        return "Giá trị cần “" + e.value + "”, nhận “" + n.value + "”";
      for (const [k, v] of Object.entries(e.attr || {}))
        if (n.getAttribute(k) !== (v === null ? null : String(v)))
          return "Thuộc tính " + k + " cần " + v;
      for (const c of e.classes || [])
        if (!n.classList.contains(c)) return "Thiếu class " + c;
      if (e.visible !== undefined) {
        const s = getComputedStyle(n);
        const visible =
          !n.hidden && s.display !== "none" && s.visibility !== "hidden";
        if (visible !== e.visible) return "Trạng thái hiển thị chưa đúng";
      }
      for (const [k, v] of Object.entries(e.css || {}))
        if (getComputedStyle(n)[k] !== v) return "CSS " + k + " chưa đúng";
    }
    return null;
  }
  function waitFor(expectation) {
    if (!check(expectation)) return Promise.resolve();
    return new Promise((resolve, reject) => {
      let timer;
      const observer = new MutationObserver(verify);
      function finish(error) {
        clearTimeout(timer);
        observer.disconnect();
        error ? reject(error) : resolve();
      }
      function verify() {
        try {
          if (!check(expectation)) finish();
        } catch (error) {
          finish(error);
        }
      }
      observer.observe(document.body, {
        attributes: true,
        childList: true,
        subtree: true,
        characterData: true,
      });
      timer = setTimeout(
        () =>
          finish(
            new Error(
              "Chờ trạng thái DOM quá thời gian: " + expectation.selector,
            ),
          ),
        Math.min(5000, Math.max(100, Number(expectation.timeout) || 5000)),
      );
      verify();
    });
  }
  async function runTests() {
    const results = [];
    for (const test of tests || []) {
      let error = null;
      try {
        for (const a of test.actions || []) {
          if (a.type === "waitFor") {
            await waitFor(a);
            continue;
          }
          if (a.type === "wait") {
            await wait(a.ms || 250);
            continue;
          }
          const n = find.call(document, a.selector);
          if (!n) throw new Error("Không tìm thấy " + a.selector);
          if (a.type === "click") n.click();
          else if (a.type === "input" || a.type === "change") {
            n.value = a.value ?? "";
            n.dispatchEvent(new Event(a.type, { bubbles: true }));
          } else if (a.type === "submit")
            n.dispatchEvent(
              new Event("submit", { bubbles: true, cancelable: true }),
            );
          else if (a.type === "key")
            n.dispatchEvent(
              new KeyboardEvent("keydown", {
                key: a.key,
                bubbles: true,
                cancelable: true,
              }),
            );
          await Promise.resolve();
        }
        if (runtimeErrors.length)
          throw new Error("Lỗi thực thi: " + runtimeErrors[0]);
        for (const e of test.expect || []) {
          const issue = check(e);
          if (issue) throw new Error(e.selector + ": " + issue);
        }
        for (const text of test.logs || [])
          if (!logs.some((l) => l.includes(text)))
            throw new Error("Console chưa có “" + text + "”");
        for (const text of test.exactLogs || [])
          if (!logs.includes(text))
            throw new Error("Console chưa có dòng chính xác “" + text + "”");
      } catch (e) {
        error = e.message;
      }
      results.push({ name: test.name, pass: !error, error });
    }
    send("tests", results);
    snapshot();
  }
  // The load event fires after the student script has executed.
  window.addEventListener(
    "load",
    () => {
      snapshot();
      send("ready", {});
      if (tests?.length) runTests();
    },
    { once: true },
  );
  if (config.mockApi) installMockAPI((data) => send("api", data));
  if (config.trace || config.storageData !== null)
    installProblemRuntime(config, send, label);
}

const safeJSON = (value) =>
  JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
export function makeDocument(
  files,
  {
    token,
    guard,
    tests = [],
    trace = false,
    storageData = null,
    mockApi = false,
  },
) {
  const js = instrument(files.js, guard);
  // Markup is confined to the child document; active embedded documents are stripped.
  const html = files.html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, "")
    .replace(/<(?:iframe|object|embed|base|meta|link)\b[^>]*>/gi, "");
  const nonce = token;
  return (
    '<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'nonce-' +
    nonce +
    "'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'\"><style>" +
    BASE_CSS +
    "\n" +
    files.css.replace(/<\/style/gi, "<\\/style") +
    "</style></head><body>" +
    html +
    '<script nonce="' +
    nonce +
    '">(' +
    bootstrap.toString() +
    ")(" +
    safeJSON({ token, guard, tests, trace, storageData, mockApi }) +
    "," +
    formatConsoleValue.toString() +
    "," +
    installProblemRuntime.toString() +
    "," +
    installMockAPI.toString() +
    ');</script><script nonce="' +
    nonce +
    '">' +
    js.replace(/<\/script/gi, "<\\/script") +
    "\n//# sourceURL=studio.js</script></body></html>"
  );
}

export function launch(
  container,
  files,
  {
    tests = [],
    onMessage = () => {},
    hidden = false,
    trace = false,
    storageData = null,
    mockApi = false,
    reportTimeout = 12000,
  } = {},
) {
  const token = crypto.randomUUID().replace(/-/g, ""),
    guard = "__tick_" + token;
  const iframe = document.createElement("iframe");
  iframe.title = hidden
    ? "Khung kiểm tra tương tác"
    : "Kết quả chạy JavaScript";
  iframe.setAttribute("sandbox", "allow-scripts");
  iframe.setAttribute("referrerpolicy", "no-referrer");
  if (hidden)
    iframe.style.cssText =
      "position:fixed;left:-10000px;top:0;width:800px;height:600px;border:0;";
  let stopped = false,
    timeout,
    resolveReport,
    resolveReady;
  const report = new Promise((r) => (resolveReport = r)),
    ready = new Promise((r) => (resolveReady = r));
  const receive = (e) => {
    if (
      stopped ||
      e.source !== iframe.contentWindow ||
      e.data?.token !== token ||
      !e.data.studio
    )
      return;
    const type = e.data.type,
      data = cleanMessage(type, e.data.data);
    if (data === null) return;
    if (type === "ready") resolveReady(true);
    if (type === "tests") {
      clearTimeout(timeout);
      resolveReport(data);
    }
    onMessage(type, data);
  };
  function stop() {
    if (stopped) return;
    stopped = true;
    clearTimeout(timeout);
    window.removeEventListener("message", receive);
    iframe.remove();
    resolveReport([
      { name: "Đã dừng lượt chạy", pass: false, error: "Đã dừng" },
    ]);
    resolveReady(false);
  }
  window.addEventListener("message", receive);
  try {
    iframe.srcdoc = makeDocument(files, {
      token,
      guard,
      tests,
      trace,
      storageData,
      mockApi,
    });
  } catch (e) {
    window.removeEventListener("message", receive);
    throw e;
  }
  container.append(iframe);
  timeout = setTimeout(
    () => {
      if (tests.length)
        resolveReport([
          {
            name: "Giới hạn thời gian",
            pass: false,
            error:
              "Bài kiểm tra chưa hoàn tất trong thời gian cho phép. Kiểm tra vòng lặp và trạng thái bất đồng bộ.",
          },
        ]);
      resolveReady(false);
    },
    Math.min(
      30000,
      Math.max(1000, Number.isFinite(reportTimeout) ? reportTimeout : 12000),
    ),
  );
  return {
    iframe,
    ready,
    report,
    stop,
    inspect: (selector) =>
      iframe.contentWindow.postMessage(
        { token, type: "inspect", selector },
        "*",
      ),
  };
}
