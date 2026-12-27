(function () {
  "use strict";

  const formLich = document.getElementById("form-lich");
  const inputNgay = document.getElementById("nhap-ngay");
  const inputThang = document.getElementById("nhap-thang");
  const inputNam = document.getElementById("nhap-nam");

  const elNam = document.getElementById("hien-nam");
  const elThang = document.getElementById("hien-thang");
  const elNgay = document.getElementById("hien-ngay");
  const elThu = document.getElementById("hien-thu");
  const elLoiChao = document.getElementById("loi-chao");
  const elThongBaoLoi = document.getElementById("thong-bao-loi");

  const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

  function layLoiChao(gio) {
    if (gio < 12) {
      return "Chào buổi sáng!";
    }
    if (gio < 18) {
      return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
  }

  function capNhatLoiChao() {
    const gioHienTai = new Date().getHours();
    elLoiChao.textContent = layLoiChao(gioHienTai);
  }

  function taoNgayHopLe(ngay, thang, nam) {
    if (
      !Number.isInteger(ngay) ||
      !Number.isInteger(thang) ||
      !Number.isInteger(nam) ||
      nam < 1 ||
      nam > 9999 ||
      thang < 1 ||
      thang > 12 ||
      ngay < 1 ||
      ngay > 31
    ) {
      return null;
    }

    const d = new Date(nam, thang - 1, ngay);
    if (
      d.getFullYear() !== nam ||
      d.getMonth() !== thang - 1 ||
      d.getDate() !== ngay
    ) {
      return null;
    }
    return d;
  }

  function hienThiLich(ngay, thang, nam) {
    const dateObj = taoNgayHopLe(ngay, thang, nam);
    if (!dateObj) {
      elThongBaoLoi.textContent =
        "Ngày " + ngay + "/" + thang + "/" + nam + " không hợp lệ. Vui lòng kiểm tra lại!";
      return false;
    }

    elThongBaoLoi.textContent = "";
    elNam.textContent = String(nam);
    elThang.textContent = "Tháng " + thang;
    elNgay.textContent = String(ngay);
    elThu.textContent = dinhDangThu.format(dateObj);
    return true;
  }

  formLich.addEventListener("submit", function (event) {
    event.preventDefault();

    const ngay = Number.parseInt(inputNgay.value, 10);
    const thang = Number.parseInt(inputThang.value, 10);
    const nam = Number.parseInt(inputNam.value, 10);

    capNhatLoiChao();
    hienThiLich(ngay, thang, nam);
  });

  // Khởi tạo theo ngày hiện tại của hệ thống
  const homNay = new Date();
  inputNgay.value = String(homNay.getDate());
  inputThang.value = String(homNay.getMonth() + 1);
  inputNam.value = String(homNay.getFullYear());

  capNhatLoiChao();
  hienThiLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
})();
