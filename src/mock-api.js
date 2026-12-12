// Self-contained: the same adapter is serialized into the sandbox and exported projects.
export function installMockAPI(onRequest = function () {}) {
  const tables = { students: [], products: [] };
  let nextId = 1;
  window.fetch = async function mockFetch(input, options = {}) {
    const raw = typeof input === "string" ? input : input.url;
    const url = new URL(raw, "https://studio.invalid");
    const method = String(options.method || "GET").toUpperCase();
    await new Promise(function (resolve) {
      setTimeout(resolve, 80);
    });
    if (options.signal?.aborted) throw new DOMException("Đã hủy", "AbortError");
    if (url.origin !== "https://studio.invalid")
      throw new TypeError(
        "Mock API chỉ nhận đường dẫn /students hoặc /products.",
      );
    const match = /^\/(students|products)(?:\/(\d+))?\/?$/.exec(url.pathname);
    function respond(status, data) {
      onRequest({ method, url: url.pathname + url.search, status });
      return new Response(JSON.stringify(data), {
        status,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (!match) return respond(404, { message: "Không tìm thấy endpoint" });
    if (url.searchParams.get("fail") === "1") {
      onRequest({ method, url: url.pathname + url.search, status: 0 });
      throw new TypeError("Mất kết nối mô phỏng");
    }
    if (url.searchParams.get("status") === "500")
      return respond(500, { message: "Máy chủ mô phỏng gặp lỗi" });
    const table = tables[match[1]],
      id = Number(match[2]);
    const index = table.findIndex(function (item) {
      return item.id === id;
    });
    if (method === "GET")
      return match[2]
        ? index < 0
          ? respond(404, { message: "Không có bản ghi" })
          : respond(200, table[index])
        : respond(200, table);
    if (method === "DELETE") {
      if (index < 0) return respond(404, { message: "Không có bản ghi" });
      return respond(200, table.splice(index, 1)[0]);
    }
    if (!["POST", "PUT", "PATCH"].includes(method))
      return respond(405, { message: "Phương thức không được hỗ trợ" });
    let body;
    try {
      body = JSON.parse(options.body || "{}");
    } catch {
      return respond(400, { message: "JSON không hợp lệ" });
    }
    if (!body || Array.isArray(body) || typeof body !== "object")
      return respond(400, { message: "Cần một object JSON" });
    if (method === "POST" && !match[2]) {
      if (table.length >= 100)
        return respond(409, { message: "Đã đủ 100 bản ghi thực hành" });
      const item = { ...body, id: nextId++ };
      table.push(item);
      return respond(201, item);
    }
    if (index < 0) return respond(404, { message: "Không có bản ghi" });
    table[index] = { ...(method === "PATCH" ? table[index] : {}), ...body, id };
    return respond(200, table[index]);
  };
}
