//---------------/quản lý tiêu thụ điện/-------------//
/*
input:
- Tên khách hàng
- Số Kw tiêu thụ
  +50kw đầu: 500đ/kw
  +50kw kế: 650đ/kw
  +Kế 100kw: 850đ/kw
  +150kw kế: 1100đ/kw
  +Còn lại: 1300đ/kw
process:
- Tính tiền theo quy tắc đã cho
- Tiền = 50 * 500 + 50 * 650 + 100 * 850 + 150 * 1100 + (số Kw - 400) * 1300
output:
- Tổng tiền điện phải trả
*/
document.getElementById("btnQuanLyTieuThuDien").onclick = () => {
  let tenKhachHang = document.getElementById("tenKhachHang").value;
  let soKw = parseFloat(document.getElementById("soKw").value);

  // Kiểm tra các giá trị phải được nhập
  if (tenKhachHang === "" || isNaN(soKw)) {
    showResult(
      "resultQuanLyTieuThuDien",
      "Vui lòng nhập đầy đủ tên khách hàng và số Kw tiêu thụ!"
    );
    return;
  }

  // Kiểm tra số Kw không được âm
  if (soKw < 0) {
    showResult("resultQuanLyTieuThuDien", "Số Kw tiêu thụ không được âm!");
    return;
  }

  let tienDien = 0;

  if (soKw <= 50) {
    tienDien = soKw * 500;
  } else if (soKw <= 100) {
    tienDien = 50 * 500 + (soKw - 50) * 650;
  } else if (soKw <= 200) {
    tienDien = 50 * 500 + 50 * 650 + (soKw - 100) * 850;
  } else if (soKw <= 350) {
    tienDien = 50 * 500 + 50 * 650 + 100 * 850 + (soKw - 200) * 1100;
  } else {
    tienDien =
      50 * 500 + 50 * 650 + 100 * 850 + 150 * 1100 + (soKw - 350) * 1300;
  }

  // Hiển thị kết quả
  showResult(
    "resultQuanLyTieuThuDien",
    `Tên khách hàng: ${tenKhachHang}, Tổng tiền điện phải trả: ${tienDien.toLocaleString()}đ`
  );
};
