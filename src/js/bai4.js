//---------------/Tính tiền cap/-------------//
/*
input:
- Mã khách hàng
- Loại khách hàng (Nhà dân hoặc Doanh nghiệp)
- Số kết nối (chỉ nhập nếu là Doanh nghiệp)
- Số kênh cao cấp 
process:
- Nếu là Nhà dân:
  + Phí xử lý hóa đơn: 4.5$
  + Phí dịch vụ cơ bản: 20.5$
  + Thuê kênh cao cấp: 7.5$ / kênh
- Nếu là Doanh nghiệp:
  + Phí xử lý hóa đơn: 15$
  + Phí dịch vụ cơ bản: 75$ cho tổng 10 kết nối đầu, mỗi kết nối thêm 5$ / kết nối
  + Thuê kênh cao cấp: 50$ / kênh
output:
- Mã khách hàng: {maKhachHang}; Tiền cáp: {tienCap}$
*/

document.getElementById("loaiKhachHang").onchange = () => {
  const loaiKhachHang = document.getElementById("loaiKhachHang").value;
  const soKetNoiContainer = document.getElementById("soKetNoiContainer");
  if (loaiKhachHang === "doanhNghiep") {
    soKetNoiContainer.classList.remove("hidden");
  } else {
    soKetNoiContainer.classList.add("hidden");
  }
};

document.getElementById("btnTinhTienCap").onclick = () => {
  const maKhachHang = document.getElementById("maKhachHang").value;
  const loaiKhachHang = document.getElementById("loaiKhachHang").value;
  const soKetNoi = document.getElementById("soKetNoi").value * 1;
  const soKenhCaoCap = document.getElementById("soKenhCaoCap").value;

  // Kiểm tra các giá trị phải được nhập
  // phải chọn loại khách hàng, nhập mã khách hàng, số kênh cao cấp
  // nếu là doanh nghiệp thì phải nhập số kết nối
  if (
    maKhachHang === "" ||
    loaiKhachHang === "0" ||
    soKenhCaoCap === 0 ||
    (loaiKhachHang === "doanhNghiep" && soKetNoi === "")
  ) {
    showResult(
      "resultTinhTienCap",
      "Vui lòng nhập đầy đủ các trường thông tin!"
    );
    return;
  }

  if (loaiKhachHang === "doanhNghiep" && soKetNoi * 1 <= 0) {
    showResult(
      "resultTinhTienCap",
      "Vui lòng nhập số kết nối hợp lệ cho doanh nghiệp!"
    );
    return;
  }

  let tienCap = 0;
  if (loaiKhachHang === "nhaDan") {
    tienCap = 4.5 + 20.5 + soKenhCaoCap * 7.5;
  } else if (loaiKhachHang === "doanhNghiep") {
    if (isNaN(soKetNoi) || soKetNoi < 0) {
      showResult(
        "resultTinhTienCap",
        "Vui lòng nhập số kết nối hợp lệ cho doanh nghiệp!"
      );
      return;
    }
    tienCap =
      15 + (soKetNoi <= 10 ? 75 : 75 + (soKetNoi - 10) * 5) + soKenhCaoCap * 50;
  }

  // Hiển thị kết quả
  showResult(
    "resultTinhTienCap",
    `Mã khách hàng: ${maKhachHang}; Tiền cáp: ${tienCap.toFixed(2)}$`
  );
};
