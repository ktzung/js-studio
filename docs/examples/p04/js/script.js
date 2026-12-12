// Bài toán: Đổi trạng thái đèn và nhãn nút nhất quán qua nhiều lần click.

// STEP 1: SELECT — Chọn đúng phần tử trong HTML
const den = document.getElementById("den");
const congTac = document.getElementById("cong-tac");

// STEP 2: LISTEN — Đăng ký sự kiện với hàm có tên
congTac.addEventListener("click", batTatDen);

// STEP 3: HANDLE — Xử lý yêu cầu của người dùng
function batTatDen() {
  const dangBat = den.classList.toggle("bat");
  den.textContent = dangBat ? "Đèn đang bật" : "Đèn đang tắt";
  den.setAttribute("aria-label", den.textContent);
  congTac.setAttribute("aria-pressed", String(dangBat));
  congTac.textContent = dangBat ? "Tắt đèn" : "Bật đèn";
}
