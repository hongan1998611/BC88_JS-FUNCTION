//---------------/hàm tính quản lý tuyển sinh/-------------//
//  1. Điểm tổng kết >= điểm chuẩn (Và không có môn nào điểm không)

// - Điểm tổng kết là tổng điểm 3 môn thi và điểm ưu tiên

// - Điểm ưu tiên bao gồm điểm ưu tiên theo khu vực và điểm ưu tiên theo đối tượng

// 2. Lưu ý

// - Nhập x nếu không thuộc khu vực ưu tiên

// - Nhập 0 nếu không thuộc đối tượng ưu tiên

/*
input:
- Điểm thi môn 1
- Điểm thi môn 2
- Điểm thi môn 3
- Điểm ưu tiên khu vực (A: 2 điểm, B: 1 điểm, C: 0.5 điểm)
- Điểm ưu tiên đối tượng (1: 2.5 điểm, 2: 1.5 điểm, 3: 1 điểm)
- Điểm chuẩn (tối đa 30 điểm)
process:
- Tính điểm tổng kết = điểm thi môn 1 + điểm thi môn 2 + điểm thi môn 3 + điểm ưu tiên khu vực + điểm ưu tiên đối tượng
- Nếu điểm tổng kết >= điểm chuẩn và không có môn nào điểm không thì đỗ
- Nếu điểm tổng kết < điểm chuẩn hoặc có môn nào điểm không thì trượt
output:
- Kết quả: Bạn đã đâu hoặc trượt. Tổng điểm là: <tổng điểm>
*/
document.getElementById("btnQuanLyTuyenSinh").onclick = () => {
  const diemMon1 = parseFloat(document.getElementById("diemMon1").value);
  const diemMon2 = parseFloat(document.getElementById("diemMon2").value);
  const diemMon3 = parseFloat(document.getElementById("diemMon3").value);
  const khuVucUuTienValue = document.getElementById("khuVucUuTien").value;
  const doiTuongUuTienValue = document.getElementById("doiTuongUuTien").value;
  const diemChuanValue = document.getElementById("diemChuan").value;

  // Kiểm tra các giá trị phải được nhập/chọn hết
  if (
    isNaN(diemMon1) ||
    isNaN(diemMon2) ||
    isNaN(diemMon3) ||
    khuVucUuTienValue === "" ||
    doiTuongUuTienValue === "" ||
    diemChuanValue === ""
  ) {
    showResult(
      "resultQuanLyTuyenSinh",
      "Vui lòng nhập/chọn đầy đủ tất cả các trường!"
    );
    return;
  }

  const diemUuTienKhuVuc = parseFloat(khuVucUuTienValue);
  const diemUuTienDoiTuong = parseFloat(doiTuongUuTienValue);
  const diemChuan = parseFloat(diemChuanValue);

  // Tính điểm tổng kết
  const tongDiem =
    diemMon1 + diemMon2 + diemMon3 + diemUuTienKhuVuc + diemUuTienDoiTuong;

  // Kiểm tra điều kiện đỗ/trượt
  let ketQua = "";
  if (diemMon1 <= 0 || diemMon2 <= 0 || diemMon3 <= 0) {
    ketQua = `Bạn đã rớt. Do có điểm nhỏ hơn hoặc bằng 0`;
  } else if (tongDiem >= diemChuan) {
    ketQua = `Bạn đã đậu. Tổng điểm là: ${tongDiem}`;
  } else {
    ketQua = `Bạn đã rớt. Tổng điểm là: ${tongDiem}`;
  }

  // Hiển thị kết quả
  showResult("resultQuanLyTuyenSinh", ketQua);
};
