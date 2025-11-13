// Hàm chạy khi trang tải xong
function initGallery() {
  console.log("Trang đã tải – thêm tabindex cho hình ảnh...");
  addTabFocus();
  addEventListeners();
}

// Hàm thêm thuộc tính tabindex cho từng hình ảnh
function addTabFocus() {
  const figures = document.querySelectorAll("#gallery figure");
  for (let i = 0; i < figures.length; i++) {
    figures[i].setAttribute("tabindex", "0");
  }
  console.log("Đã thêm tabindex cho tất cả hình ảnh");
}

// Hàm thêm các event listener cho focus / blur / mouse
function addEventListeners() {
  const figures = document.querySelectorAll("#gallery figure");

  figures.forEach((fig) => {
    // Khi di chuột vào
    fig.addEventListener("mouseover", () => {
      fig.style.boxShadow = "0 0 10px #007BFF";
    });

    // Khi di chuột ra
    fig.addEventListener("mouseleave", () => {
      fig.style.boxShadow = "";
    });

    // Khi focus bằng bàn phím (Tab)
    fig.addEventListener("focus", () => {
      fig.style.outline = "3px solid #ff6600";
    });

    // Khi blur (mất focus)
    fig.addEventListener("blur", () => {
      fig.style.outline = "";
    });
  });

  console.log("Đã thêm sự kiện focus, blur, mouseover, mouseleave");
}
