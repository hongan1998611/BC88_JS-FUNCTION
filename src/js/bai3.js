//---------------/quản lý thuế thu nhập cá nhân/-------------//
/*
input:
- Họ tên
- Tổng thu nhập năm
- Số người phụ thuộc
process:
- Tính thu nhập chịu thuế = Tổng thu nhập năm - 4 triệu - Số người phụ thuộc * 1.6 triệu
- Tính thuế thu nhập cá nhân theo bảng thuế suất đã cho
output:
- Kết quả: Họ tên {hoTen}; Tiền thuế thu nhập cá nhân: {tienThue}VND
*/
document.getElementById("btnTinhThueTncn").onclick = () => {
  const hoTen = document.getElementById("hoTen").value;
  const tongThuNhapNam = parseFloat(
    document.getElementById("tongThuNhapNam").value
  );
  const soNguoiPhuThuoc = parseInt(
    document.getElementById("soNguoiPhuThuoc").value
  );

  // Kiểm tra các giá trị phải được nhập
  if (hoTen === "" || isNaN(tongThuNhapNam) || isNaN(soNguoiPhuThuoc)) {
    showResult(
      "resultTinhThueTNCN",
      "Vui lòng nhập đầy đủ họ tên, tổng thu nhập năm và số người phụ thuộc!"
    );
    return;
  }

  if (tongThuNhapNam < 0 || soNguoiPhuThuoc < 0) {
    showResult(
      "resultTinhThueTNCN",
      "Tổng thu nhập năm và số người phụ thuộc không được âm!"
    );
    return;
  }

  // Tính thu nhập chịu thuế
  const thuNhapChiuThue =
    tongThuNhapNam - 4_000_000 - soNguoiPhuThuoc * 1_600_000;

  // Tính thuế thu nhập cá nhân theo bảng thuế suất
  let thueTNCN = 0;
  if (thuNhapChiuThue <= 60_000_000) {
    thueTNCN = (thuNhapChiuThue * 5) / 100;
  } else if (thuNhapChiuThue <= 120_000_000) {
    thueTNCN = (thuNhapChiuThue * 10) / 100;
  } else if (thuNhapChiuThue <= 210_000_000) {
    thueTNCN = (thuNhapChiuThue * 15) / 100;
  } else if (thuNhapChiuThue <= 384_000_000) {
    thueTNCN = (thuNhapChiuThue * 20) / 100;
  } else if (thuNhapChiuThue <= 624_000_000) {
    thueTNCN = (thuNhapChiuThue * 25) / 100;
  } else if (thuNhapChiuThue <= 960_000_000) {
    thueTNCN = (thuNhapChiuThue * 30) / 100;
  } else {
    thueTNCN = (thuNhapChiuThue * 35) / 100;
  }

  // Hiển thị kết quả
  showResult(
    "resultTinhThueTNCN",
    `Họ tên: ${hoTen}; Tiền thuế thu nhập cá nhân: ${thueTNCN.toLocaleString()}đ`
  );
};
