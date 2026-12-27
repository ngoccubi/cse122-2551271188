(function () {
  "use strict";

  const formViec = document.getElementById("form-viec");
  const inputViec = document.getElementById("o-nhap-viec");
  const elDanhSach = document.getElementById("danh-sach");
  const elThongKe = document.getElementById("thong-ke");

  let nextId = 4;
  let danhSachViec = [
    { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, ten: "Làm bài tập CSS Grid", done: false },
    { id: 3, ten: "Quay video OBS nộp bài", done: false }
  ];

  function capNhatThongKe() {
    const soChuaXong = danhSachViec.filter(function (viec) {
      return !viec.done;
    }).length;
    elThongKe.textContent = "Còn " + soChuaXong + " việc chưa hoàn thành";
  }

  function ketXuatDanhSach() {
    elDanhSach.textContent = "";

    if (danhSachViec.length === 0) {
      const liTrong = document.createElement("li");
      liTrong.className = "trong";
      liTrong.textContent = "Chưa có công việc nào. Hãy thêm việc mới ở trên!";
      elDanhSach.appendChild(liTrong);
      capNhatThongKe();
      return;
    }

    const fragment = document.createDocumentFragment();

    danhSachViec.forEach(function (viec) {
      const li = document.createElement("li");
      li.dataset.id = String(viec.id);
      if (viec.done) {
        li.classList.add("done");
      }

      const oKiem = document.createElement("span");
      oKiem.className = "o-kiem";
      oKiem.setAttribute("role", "checkbox");
      oKiem.setAttribute("aria-checked", String(viec.done));
      oKiem.setAttribute("aria-label", "Đánh dấu hoàn thành: " + viec.ten);

      const tenViec = document.createElement("span");
      tenViec.className = "ten-viec";
      tenViec.textContent = viec.ten;

      const nutXoa = document.createElement("button");
      nutXoa.type = "button";
      nutXoa.className = "nut-xoa";
      nutXoa.textContent = "Xoá";
      nutXoa.setAttribute("aria-label", "Xoá công việc: " + viec.ten);

      li.appendChild(oKiem);
      li.appendChild(tenViec);
      li.appendChild(nutXoa);
      fragment.appendChild(li);
    });

    elDanhSach.appendChild(fragment);
    capNhatThongKe();
  }

  function themViec(ten) {
    const noiDung = ten.trim();
    if (!noiDung) {
      inputViec.focus();
      return;
    }
    danhSachViec.push({
      id: nextId,
      ten: noiDung,
      done: false
    });
    nextId += 1;
    inputViec.value = "";
    inputViec.focus();
    ketXuatDanhSach();
  }

  function doiTrangThai(id) {
    danhSachViec = danhSachViec.map(function (viec) {
      if (viec.id === id) {
        return { id: viec.id, ten: viec.ten, done: !viec.done };
      }
      return viec;
    });
    ketXuatDanhSach();
  }

  function xoaViec(id) {
    danhSachViec = danhSachViec.filter(function (viec) {
      return viec.id !== id;
    });
    ketXuatDanhSach();
  }

  formViec.addEventListener("submit", function (event) {
    event.preventDefault();
    themViec(inputViec.value);
  });

  elDanhSach.addEventListener("click", function (event) {
    const li = event.target.closest("li[data-id]");
    if (!li) {
      return;
    }
    const id = Number.parseInt(li.dataset.id, 10);

    if (event.target.closest(".nut-xoa")) {
      xoaViec(id);
      return;
    }

    doiTrangThai(id);
  });

  ketXuatDanhSach();
})();
