// Serialized into the child only. No references to parent state or imports.
export function installProblemRuntime(config, send, label) {
  if (config.storageData !== null) {
    const memory = new Map(Object.entries(config.storageData || {}));
    function publish() {
      send("storage", Object.fromEntries(memory));
    }
    const storage = {
      getItem(key) {
        return memory.get(String(key)) ?? null;
      },
      setItem(key, value) {
        key = String(key);
        value = String(value);
        const next = new Map(memory);
        next.set(key, value);
        if (
          next.size > 32 ||
          JSON.stringify(Object.fromEntries(next)).length > 20000
        )
          throw new DOMException(
            "Kho thực hành vượt 20 KB",
            "QuotaExceededError",
          );
        memory.set(key, value);
        publish();
      },
      removeItem(key) {
        memory.delete(String(key));
        publish();
      },
      clear() {
        memory.clear();
        publish();
      },
      key(index) {
        return [...memory.keys()][Number(index)] ?? null;
      },
      get length() {
        return memory.size;
      },
    };
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      value: storage,
    });
  }
  if (!config.trace) return;
  let count = 0;
  function emit(data) {
    if (count++ < 250) send("trace", data);
  }
  for (const pair of [
    [Document.prototype, "getElementById"],
    [Document.prototype, "querySelector"],
    [Document.prototype, "querySelectorAll"],
    [Element.prototype, "querySelector"],
    [Element.prototype, "querySelectorAll"],
  ]) {
    const prototype = pair[0],
      method = pair[1],
      original = prototype[method];
    prototype[method] = function (selector) {
      const result = original.call(this, selector);
      emit({
        kind: "select",
        step: 1,
        method,
        selector:
          method === "getElementById" ? "#" + selector : String(selector),
        target: result instanceof Element ? label(result) : "",
        detail:
          result?.length !== undefined
            ? result.length + " phần tử"
            : result
              ? "Tìm thấy"
              : "Không tìm thấy",
      });
      return result;
    };
  }
  const add = EventTarget.prototype.addEventListener,
    remove = EventTarget.prototype.removeEventListener;
  const records = new WeakMap();
  EventTarget.prototype.addEventListener = function (type, listener, options) {
    if (!listener || !["function", "object"].includes(typeof listener))
      return add.call(this, type, listener, options);
    const capture = typeof options === "boolean" ? options : !!options?.capture;
    let map = records.get(this);
    if (!map) {
      map = [];
      records.set(this, map);
    }
    let record = map.find(function (r) {
      return (
        r.type === type && r.listener === listener && r.capture === capture
      );
    });
    const target = label(this) || "document/window";
    const name =
      typeof listener === "function"
        ? listener.name || "(hàm ẩn danh)"
        : "handleEvent";
    if (!record) {
      record = {
        type,
        listener,
        capture,
        wrapper: function (event) {
          emit({
            kind: "handler",
            step: 3,
            method: type,
            target,
            handler: name,
            detail: "Bắt đầu xử lý " + event.type,
          });
          return typeof listener === "function"
            ? listener.call(this, event)
            : listener.handleEvent(event);
        },
      };
      map.push(record);
    }
    emit({
      kind: "listen",
      step: 2,
      method: String(type),
      target,
      handler: name,
      detail: capture ? "Capture" : "Bubble",
    });
    return add.call(this, type, record.wrapper, options);
  };
  EventTarget.prototype.removeEventListener = function (
    type,
    listener,
    options,
  ) {
    const capture = typeof options === "boolean" ? options : !!options?.capture;
    const record = records.get(this)?.find(function (r) {
      return (
        r.type === type && r.listener === listener && r.capture === capture
      );
    });
    return remove.call(this, type, record ? record.wrapper : listener, options);
  };
  const create = Document.prototype.createElement;
  Document.prototype.createElement = function (tag, options) {
    const node = create.call(this, tag, options);
    emit({
      kind: "create",
      step: 3,
      method: "createElement",
      target: String(tag),
      detail: "Tạo node; chưa chắc đã gắn vào DOM",
    });
    return node;
  };
  for (const pair of [
    [Element.prototype, "append"],
    [Node.prototype, "appendChild"],
    [Element.prototype, "remove"],
    [Node.prototype, "removeChild"],
  ]) {
    const prototype = pair[0],
      method = pair[1],
      original = prototype[method];
    prototype[method] = function (...args) {
      const target = label(this);
      const result = original.apply(this, args);
      emit({
        kind: method.startsWith("remove") ? "delete" : "append",
        step: 3,
        method,
        target,
        detail:
          args[0] instanceof Element ? label(args[0]) : "Thay đổi cây DOM",
      });
      return result;
    };
  }
  const text = Object.getOwnPropertyDescriptor(Node.prototype, "textContent");
  Object.defineProperty(Node.prototype, "textContent", {
    ...text,
    set(value) {
      text.set.call(this, value);
      if (this instanceof Element)
        emit({
          kind: "update",
          step: 3,
          method: "textContent",
          target: label(this),
          detail: String(value).slice(0, 100),
        });
    },
  });
}
