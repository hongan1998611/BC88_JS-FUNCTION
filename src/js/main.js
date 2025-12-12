// Bắt sự kiện click cho các nút tab
const buttons = document.querySelectorAll(".btn-tab");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((btn) => {
      btn.classList.remove("active");
    });
    button.classList.add("active");
    const layout = button.getAttribute("name");
    callLayout(layout);
  });
});

//--------/hàm gọi layout các bài tập html add vào thẻ iframe/------------//
function callLayout(layout) {
  const iframe = document.querySelector("iframe");
  iframe.src = `./src/template/${layout}.html`;
}

//---------------/hàm hiển thị kết quả/-------------//
function showResult(id, result) {
  document.getElementById(id).innerText = result;
}
