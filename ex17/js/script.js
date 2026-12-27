(function () {
  "use strict";

  const form = document.getElementById("form-dk");
  const inputHoTen = document.getElementById("ho-ten");
  const inputEmail = document.getElementById("email");
  const inputMatKhau = document.getElementById("mat-khau");
  const inputXacNhan = document.getElementById("xac-nhan");

  const tbHoTen = document.getElementById("tb-ho-ten");
  const tbEmail = document.getElementById("tb-email");
  const tbMatKhau = document.getElementById("tb-mat-khau");
  const tbXacNhan = document.getElementById("tb-xac-nhan");
  const elKetQua = document.getElementById("ket-qua-dk");

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function datTrangThai(input, tbEl, hopLe, thongBao) {
    input.classList.remove("ok", "loi");
    tbEl.classList.remove("ok", "loi");

    if (hopLe) {
      input.classList.add("ok");
      input.setAttribute("aria-invalid", "false");
      tbEl.classList.add("ok");
      tbEl.textContent = "\u2713 Hợp lệ";
    } else {
      input.classList.add("loi");
      input.setAttribute("aria-invalid", "true");
      tbEl.classList.add("loi");
      tbEl.textContent = "\u2717 " + thongBao;
    }
    return hopLe;
  }

  function kiemTraHoTen() {
    const val = inputHoTen.value.trim();
    if (!val) {
      return datTrangThai(inputHoTen, tbHoTen, false, "Họ và tên không được để trống");
    }
    if (val.length < 2) {
      return datTrangThai(inputHoTen, tbHoTen, false, "Họ và tên phải có ít nhất 2 ký tự");
    }
    return datTrangThai(inputHoTen, tbHoTen, true, "");
  }

  function kiemTraEmail() {
    const val = inputEmail.value.trim();
    if (!val) {
      return datTrangThai(inputEmail, tbEmail, false, "Email không được để trống");
    }
    if (!EMAIL_REGEX.test(val)) {
      if (val.includes("@") && !val.split("@")[1]) {
        return datTrangThai(inputEmail, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
      }
      return datTrangThai(inputEmail, tbEmail, false, "Email không hợp lệ (ví dụ: an.nv@tlu.edu.vn)");
    }
    return datTrangThai(inputEmail, tbEmail, true, "");
  }

  function kiemTraMatKhau() {
    const val = inputMatKhau.value;
    if (val.length < 6) {
      return datTrangThai(inputMatKhau, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
    }
    return datTrangThai(inputMatKhau, tbMatKhau, true, "");
  }

  function kiemTraXacNhan() {
    const val = inputXacNhan.value;
    if (!val) {
      return datTrangThai(inputXacNhan, tbXacNhan, false, "Vui lòng xác nhận mật khẩu");
    }
    if (val !== inputMatKhau.value) {
      return datTrangThai(inputXacNhan, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
    }
    return datTrangThai(inputXacNhan, tbXacNhan, true, "");
  }

  inputHoTen.addEventListener("input", function () {
    elKetQua.textContent = "";
    kiemTraHoTen();
  });

  inputEmail.addEventListener("input", function () {
    elKetQua.textContent = "";
    kiemTraEmail();
  });

  inputMatKhau.addEventListener("input", function () {
    elKetQua.textContent = "";
    kiemTraMatKhau();
    if (inputXacNhan.value.length > 0 || inputXacNhan.classList.contains("loi")) {
      kiemTraXacNhan();
    }
  });

  inputXacNhan.addEventListener("input", function () {
    elKetQua.textContent = "";
    kiemTraXacNhan();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const okHoTen = kiemTraHoTen();
    const okEmail = kiemTraEmail();
    const okMatKhau = kiemTraMatKhau();
    const okXacNhan = kiemTraXacNhan();

    elKetQua.classList.remove("thanh-cong", "that-bai");

    if (okHoTen && okEmail && okMatKhau && okXacNhan) {
      elKetQua.classList.add("thanh-cong");
      elKetQua.textContent =
        "\u2713 Đăng ký tài khoản thành công cho " + inputHoTen.value.trim() + "!";
    } else {
      elKetQua.classList.add("that-bai");
      elKetQua.textContent = "\u2717 Vui lòng kiểm tra và sửa các trường đang báo lỗi.";
      const oLoiDau = form.querySelector("input.loi");
      if (oLoiDau) {
        oLoiDau.focus();
      }
    }
  });
})();
