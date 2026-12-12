const sections = {
  "hoc-tap": ["Trung tâm học", "#hoc-tap"],
  "bai-toan": ["Bài toán thực hành", "#bai-toan"],
  "nen-tang": ["Nền tảng JavaScript", "#nen-tang"],
  hoc: ["Thí nghiệm JS–DOM", "#hoc"],
  challenges: ["Luyện sửa mã", "#challenges"],
  "du-an": ["Dự án mẫu", "#du-an"],
  test: ["Kiểm tra", "#kiem-tra"],
  api: ["Tra cứu API DOM", "#api"],
  "tu-dien": ["Từ điển", "#tu-dien"],
  "ban-do": ["Bản đồ kiến thức", "#ban-do"],
  "go-loi": ["Debugging Lab", "#go-loi"],
  "giao-vien": ["Dành cho giảng viên", "#giao-vien"],
};
export function navigationBar(mode, active, title, esc) {
  const [name, href] = sections[mode] || sections["hoc-tap"];
  return `<nav class="workflow-nav" aria-label="Vị trí và điều hướng"><a class="workflow-back" href="${active || mode === "test" ? href : "#hoc-tap"}">← ${active ? "Danh sách · " + name : mode === "test" ? "Chọn trò chơi" : "Trung tâm học"}</a><span class="workflow-location" aria-current="page">${esc(active && title ? title : name)}</span><details class="workflow-menu"><summary>Nội dung ▾</summary><div><strong>HỌC</strong>${["hoc-tap", "nen-tang", "bai-toan", "hoc", "du-an", "challenges"].map((id) => `<a href="${sections[id][1]}" ${id === mode ? 'aria-current="page"' : ""}>${sections[id][0]}</a>`).join("")}<strong>KIỂM TRA</strong><a href="#kiem-tra">Chọn trò chơi / DOM cứu hộ</a><strong>TRA CỨU & HỖ TRỢ</strong>${["tu-dien", "api", "ban-do", "go-loi", "giao-vien"].map((id) => `<a href="${sections[id][1]}">${sections[id][0]}</a>`).join("")}<a href="https://ktzung.github.io/css-studio/">Mở CSS Studio ↗</a></div></details></nav>`;
}
export function learningHome({ repairs, resume, esc }) {
  return `<section class="learning-home"><span class="eyebrow">HỌC JAVASCRIPT</span><h1>Chọn việc bạn muốn làm.</h1><p>Mới bắt đầu: học nền tảng rồi thử một bài toán. Đã biết cơ bản: luyện sửa mã hoặc làm dự án.</p>${resume ? `<a class="resume-learning" href="${esc(resume.hash)}">Tiếp tục: ${esc(resume.title)} →</a>` : ""}<div class="learning-paths">${[
    [
      "#nen-tang",
      "Nền tảng JavaScript",
      "28 chuyên đề",
      "Đọc lý thuyết, chạy ví dụ và tự kiểm tra từng khái niệm.",
      "Học từ đầu",
    ],
    [
      "#bai-toan",
      "Bài toán thực hành",
      "60 bài · 6 cấp",
      "Xem sản phẩm mẫu, tìm phần tử, gắn sự kiện rồi xử lý dữ liệu.",
      "Chọn bài toán",
    ],
    [
      "#challenges",
      "Luyện sửa mã JS–DOM",
      repairs + " bài · 3 mức",
      "Chọn chủ đề và độ khó, sửa lỗi rồi kiểm tra hành vi thật.",
      "Chọn bài sửa mã",
    ],
    [
      "#du-an",
      "Dự án mẫu",
      "3 dự án · 12 bước",
      "Ghép kiến thức thành ứng dụng, kiểm tra từng bước trước khi đi tiếp.",
      "Chọn dự án",
    ],
  ]
    .map(
      ([url, title, count, text, action]) =>
        `<a class="learning-path" href="${url}"><small>${count}</small><h2>${title}</h2><p>${text}</p><strong>${action} →</strong></a>`,
    )
    .join(
      "",
    )}</div><div class="learning-shortcuts"><a href="#hoc">36 thí nghiệm JS–DOM</a><a href="#tu-dien">Tra thuật ngữ</a><a href="#kiem-tra">Tự kiểm tra qua trò chơi →</a></div></section>`;
}
