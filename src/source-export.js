import { installMockAPI } from "./mock-api.js";
import { BASE_CSS } from "./runner.js";
export function sourceFiles(
  lesson,
  files = { html: lesson.html, css: lesson.css || "", js: lesson.js },
) {
  const title = lesson.title.replace(
    /[&<>\"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
  const output = {
    "index.html": `<!doctype html>\n<html lang="vi">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width,initial-scale=1">\n  <title>${title}</title>\n  <link rel="stylesheet" href="css/style.css">\n${lesson.mockApi ? '  <script src="js/mock-api.js" defer></script>\n' : ""}  <script src="js/script.js" defer></script>\n</head>\n<body>\n${files.html}\n</body>\n</html>\n`,
    "css/style.css": `${BASE_CSS}\nbody{max-width:1000px;margin:30px auto}table{border-collapse:collapse}td,th{padding:8px;border:1px solid #ccd5df}\n${files.css || ""}\n`,
    "js/script.js": files.js + "\n",
    "README.txt": `${lesson.title}\n\n${lesson.realWorldProblem}\n\nMở index.html để chạy bài DOM, không cần Node.js/framework. Nếu dùng localStorage, nên mở thư mục bằng VS Code Live Server để có origin HTTP ổn định. Mã nguồn gồm ba bước SELECT / LISTEN / HANDLE.\n${lesson.mockApi ? "Bài này dùng REST API mô phỏng trong js/mock-api.js: GET/POST/PATCH/PUT/DELETE, có độ trễ và lỗi. Dữ liệu API đặt lại khi tải trang. Không có máy chủ hay yêu cầu mạng thật. Muốn dùng backend thật, bỏ mock-api.js và thay API endpoint; cấu hình CORS/xác thực phía máy chủ khi cần.\n" : ""}${lesson.storage ? "Bản tải xuống dùng localStorage thật theo origin, khác kho tách theo bài qua cầu nối trong JS Studio.\n" : ""}\nBài tự luyện: ${lesson.challenges?.[0]?.task || lesson.practiceTasks?.[0] || "Thử thay đổi đầu vào và giải thích kết quả."}\n`,
  };
  if (lesson.mockApi)
    output["js/mock-api.js"] =
      "// REST API mô phỏng, không gọi mạng.\n(" +
      installMockAPI.toString() +
      ")();\n";
  return output;
}
// Store-only ZIP: standards-compatible, no dependency or compression worker.
export function zipSource(files) {
  const encoder = new TextEncoder(),
    parts = [],
    directory = [];
  let offset = 0;
  function crc32(bytes) {
    let crc = 0xffffffff;
    for (const byte of bytes) {
      crc ^= byte;
      for (let i = 0; i < 8; i++)
        crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }
  function record(size) {
    const bytes = new Uint8Array(size);
    return { bytes, view: new DataView(bytes.buffer) };
  }
  for (const [name, text] of Object.entries(files)) {
    const path = encoder.encode(name),
      data = encoder.encode(text),
      crc = crc32(data);
    const local = record(30);
    local.view.setUint32(0, 0x04034b50, true);
    local.view.setUint16(4, 20, true);
    local.view.setUint16(6, 0x800, true);
    local.view.setUint32(14, crc, true);
    local.view.setUint32(18, data.length, true);
    local.view.setUint32(22, data.length, true);
    local.view.setUint16(26, path.length, true);
    parts.push(local.bytes, path, data);
    const central = record(46);
    central.view.setUint32(0, 0x02014b50, true);
    central.view.setUint16(4, 20, true);
    central.view.setUint16(6, 20, true);
    central.view.setUint16(8, 0x800, true);
    central.view.setUint32(16, crc, true);
    central.view.setUint32(20, data.length, true);
    central.view.setUint32(24, data.length, true);
    central.view.setUint16(28, path.length, true);
    central.view.setUint32(42, offset, true);
    directory.push(central.bytes, path);
    offset += local.bytes.length + path.length + data.length;
  }
  const directorySize = directory.reduce((sum, p) => sum + p.length, 0),
    end = record(22),
    count = Object.keys(files).length;
  end.view.setUint32(0, 0x06054b50, true);
  end.view.setUint16(8, count, true);
  end.view.setUint16(10, count, true);
  end.view.setUint32(12, directorySize, true);
  end.view.setUint32(16, offset, true);
  const result = new Uint8Array(offset + directorySize + 22);
  let cursor = 0;
  for (const part of [...parts, ...directory, end.bytes]) {
    result.set(part, cursor);
    cursor += part.length;
  }
  return result;
}
