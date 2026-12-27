(function () {
  "use strict";

  const KY_QUAN = [
    {
      stt: 1,
      ten: "Vịnh Hạ Long",
      moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
      anh: "images/1-vinh-ha-long.jpg",
      alt: "Cảnh đẹp Vịnh Hạ Long"
    },
    {
      stt: 2,
      ten: "Hang Sơn Đoòng",
      moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
      anh: "images/2-son-doong.jpg",
      alt: "Cảnh đẹp Hang Sơn Đoòng"
    },
    {
      stt: 3,
      ten: "Thác Bản Giốc",
      moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
      anh: "images/3-thac-ban-gioc.jpg",
      alt: "Cảnh đẹp Thác Bản Giốc"
    },
    {
      stt: 4,
      ten: "Fansipan",
      moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
      anh: "images/4-fansipan.jpg",
      alt: "Đỉnh núi Fansipan"
    },
    {
      stt: 5,
      ten: "Đồng bằng sông Cửu Long",
      moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
      anh: "images/5-mekong.jpg",
      alt: "Miền sông nước Đồng bằng sông Cửu Long"
    },
    {
      stt: 6,
      ten: "Động Phong Nha",
      moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
      anh: "images/6-phong-nha.jpg",
      alt: "Thạch nhũ trong Động Phong Nha"
    }
  ];

  const luoi = document.getElementById("luoi-ky-quan");
  const fragment = document.createDocumentFragment();

  KY_QUAN.forEach(function (item) {
    const article = document.createElement("article");
    article.className = "the";

    const img = document.createElement("img");
    img.src = item.anh;
    img.alt = item.alt;
    img.loading = "lazy";
    img.decoding = "async";

    const body = document.createElement("div");
    body.className = "noi-dung-the";

    const h2 = document.createElement("h2");
    h2.textContent = item.stt + ". " + item.ten;

    const p = document.createElement("p");
    p.textContent = item.moTa;

    body.appendChild(h2);
    body.appendChild(p);
    article.appendChild(img);
    article.appendChild(body);
    fragment.appendChild(article);
  });

  luoi.appendChild(fragment);
})();
