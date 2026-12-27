(function () {
  "use strict";

  const elDongHo = document.getElementById("dong-ho");
  const elLoiChao = document.getElementById("loi-chao");

  const cacAnh = [];
  for (let i = 0; i < 8; i += 1) {
    const img = document.createElement("img");
    if (i === 2 || i === 5) {
      img.src = "images/haicham.gif";
      img.alt = ":";
    } else {
      img.src = "images/00.gif";
      img.alt = "0";
    }
    elDongHo.appendChild(img);
    cacAnh.push(img);
  }

  function datChuSo(index, chuSo) {
    const duongDan = "images/0" + chuSo + ".gif";
    const img = cacAnh[index];
    if (img.getAttribute("src") !== duongDan) {
      img.setAttribute("src", duongDan);
      img.setAttribute("alt", String(chuSo));
    }
  }

  function layLoiChao(gio) {
    if (gio < 12) {
      return "Chào buổi sáng!";
    }
    if (gio < 18) {
      return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
  }

  function capNhat() {
    const hienTai = new Date();
    const gio = hienTai.getHours();
    const phut = hienTai.getMinutes();
    const giay = hienTai.getSeconds();

    const gioChuc = Math.floor(gio / 10);
    const gioDonVi = gio % 10;
    const phutChuc = Math.floor(phut / 10);
    const phutDonVi = phut % 10;
    const giayChuc = Math.floor(giay / 10);
    const giayDonVi = giay % 10;

    datChuSo(0, gioChuc);
    datChuSo(1, gioDonVi);
    datChuSo(3, phutChuc);
    datChuSo(4, phutDonVi);
    datChuSo(6, giayChuc);
    datChuSo(7, giayDonVi);

    const chuoiGio =
      String(gioChuc) +
      String(gioDonVi) +
      ":" +
      String(phutChuc) +
      String(phutDonVi) +
      ":" +
      String(giayChuc) +
      String(giayDonVi);
    elDongHo.setAttribute("aria-label", "Thời gian hiện tại " + chuoiGio);

    const loiChaoMoi = layLoiChao(gio);
    if (elLoiChao.textContent !== loiChaoMoi) {
      elLoiChao.textContent = loiChaoMoi;
    }
  }

  capNhat();
  setInterval(capNhat, 1000);
})();
