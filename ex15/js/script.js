(function () {
  "use strict";

  const elPhepTinh = document.getElementById("phep-tinh");
  const elKetQua = document.getElementById("ket-qua");
  const luoiPhim = document.getElementById("luoi-phim");

  let bieuThuc = "";
  let vuaTinh = false;

  const TOAN_TU = new Set(["+", "-", "*", "/", "%"]);

  function dinhDangHienThi(expr) {
    if (!expr) {
      return "\u00A0";
    }
    return expr
      .replace(/\*/g, " \u00D7 ")
      .replace(/\//g, " \u00F7 ")
      .replace(/\+/g, " + ")
      .replace(/-/g, " \u2212 ")
      .replace(/%/g, " % ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function tachToken(expr) {
    const tokens = [];
    let i = 0;

    while (i < expr.length) {
      const ch = expr[i];
      if (ch === " ") {
        i += 1;
        continue;
      }

      if ((ch >= "0" && ch <= "9") || ch === ".") {
        let numStr = "";
        let dotCount = 0;
        while (
          i < expr.length &&
          ((expr[i] >= "0" && expr[i] <= "9") || expr[i] === ".")
        ) {
          if (expr[i] === ".") {
            dotCount += 1;
            if (dotCount > 1) {
              throw new Error("SYNTAX");
            }
          }
          numStr += expr[i];
          i += 1;
        }
        if (numStr === ".") {
          throw new Error("SYNTAX");
        }
        tokens.push({ type: "num", value: Number(numStr) });
        continue;
      }

      if (ch === "(" || ch === ")" || TOAN_TU.has(ch)) {
        tokens.push({ type: "op", value: ch });
        i += 1;
        continue;
      }

      throw new Error("SYNTAX");
    }

    return tokens;
  }

  // Bộ phân tích đệ quy an toàn (không dùng eval hay new Function)
  function tinhBieuThucAnToan(expr) {
    const tokens = tachToken(expr);
    if (tokens.length === 0) {
      return 0;
    }

    let pos = 0;

    function peek() {
      return tokens[pos] || null;
    }

    function consume() {
      const tok = tokens[pos];
      pos += 1;
      return tok;
    }

    function parseAddSub() {
      let left = parseMulDiv();
      while (
        peek() &&
        peek().type === "op" &&
        (peek().value === "+" || peek().value === "-")
      ) {
        const op = consume().value;
        const right = parseMulDiv();
        left = op === "+" ? left + right : left - right;
      }
      return left;
    }

    function parseMulDiv() {
      let left = parseUnary();
      while (
        peek() &&
        peek().type === "op" &&
        (peek().value === "*" || peek().value === "/" || peek().value === "%")
      ) {
        const op = consume().value;
        const right = parseUnary();
        if (op === "*") {
          left = left * right;
        } else if (op === "/") {
          if (right === 0) {
            throw new Error("DIV_ZERO");
          }
          left = left / right;
        } else {
          if (right === 0) {
            throw new Error("DIV_ZERO");
          }
          left = left % right;
        }
      }
      return left;
    }

    function parseUnary() {
      if (
        peek() &&
        peek().type === "op" &&
        (peek().value === "+" || peek().value === "-")
      ) {
        const op = consume().value;
        const val = parseUnary();
        return op === "-" ? -val : val;
      }
      return parsePrimary();
    }

    function parsePrimary() {
      const tok = peek();
      if (!tok) {
        throw new Error("SYNTAX");
      }

      if (tok.type === "num") {
        consume();
        return tok.value;
      }

      if (tok.type === "op" && tok.value === "(") {
        consume();
        const val = parseAddSub();
        if (!peek() || peek().type !== "op" || peek().value !== ")") {
          throw new Error("SYNTAX");
        }
        consume();
        return val;
      }

      throw new Error("SYNTAX");
    }

    const result = parseAddSub();
    if (pos !== tokens.length || !Number.isFinite(result)) {
      throw new Error("SYNTAX");
    }

    return Number(result.toPrecision(12));
  }

  function capNhatManHinh(ketQuaText) {
    elPhepTinh.textContent = dinhDangHienThi(bieuThuc);
    if (typeof ketQuaText === "string") {
      elKetQua.textContent = ketQuaText;
    }
  }

  function xoaTatCa() {
    bieuThuc = "";
    vuaTinh = false;
    capNhatManHinh("0");
  }

  function themNgoacThongMinh() {
    if (vuaTinh) {
      bieuThuc = "";
      vuaTinh = false;
    }
    const mo = (bieuThuc.match(/\(/g) || []).length;
    const dong = (bieuThuc.match(/\)/g) || []).length;
    const cuoi = bieuThuc.slice(-1);

    if (mo > dong && ((cuoi >= "0" && cuoi <= "9") || cuoi === ")")) {
      bieuThuc += ")";
    } else if ((cuoi >= "0" && cuoi <= "9") || cuoi === ")") {
      bieuThuc += "*(";
    } else {
      bieuThuc += "(";
    }
    capNhatManHinh();
  }

  function themKyTu(val) {
    if (vuaTinh) {
      if (TOAN_TU.has(val)) {
        vuaTinh = false;
      } else {
        bieuThuc = "";
        vuaTinh = false;
      }
    }

    const cuoi = bieuThuc.slice(-1);

    if (val === ".") {
      const soHienTai = bieuThuc.split(/[+\-*/%()]/).pop() || "";
      if (soHienTai.includes(".")) {
        return;
      }
      if (soHienTai === "") {
        bieuThuc += "0.";
      } else {
        bieuThuc += ".";
      }
      capNhatManHinh();
      return;
    }

    if (TOAN_TU.has(val)) {
      if (bieuThuc === "" && val !== "-") {
        return;
      }
      if (TOAN_TU.has(cuoi)) {
        bieuThuc = bieuThuc.slice(0, -1) + val;
      } else {
        bieuThuc += val;
      }
      capNhatManHinh();
      return;
    }

    bieuThuc += val;
    capNhatManHinh();
  }

  function tinhKetQua() {
    if (!bieuThuc) {
      return;
    }
    try {
      const kq = tinhBieuThucAnToan(bieuThuc);
      capNhatManHinh(String(kq));
      bieuThuc = String(kq);
      vuaTinh = true;
    } catch (err) {
      if (err && err.message === "DIV_ZERO") {
        capNhatManHinh("Lỗi chia 0");
      } else {
        capNhatManHinh("Lỗi biểu thức");
      }
      bieuThuc = "";
      vuaTinh = false;
    }
  }

  luoiPhim.addEventListener("click", function (event) {
    const btn = event.target.closest("button");
    if (!btn) {
      return;
    }

    const action = btn.dataset.action;
    if (action === "clear") {
      xoaTatCa();
      return;
    }
    if (action === "paren") {
      themNgoacThongMinh();
      return;
    }
    if (action === "equals") {
      tinhKetQua();
      return;
    }

    const val = btn.dataset.value;
    if (val !== undefined) {
      themKyTu(val);
    }
  });

  document.addEventListener("keydown", function (event) {
    const key = event.key;
    if ((key >= "0" && key <= "9") || key === "." || TOAN_TU.has(key)) {
      event.preventDefault();
      themKyTu(key);
    } else if (key === "(" || key === ")") {
      event.preventDefault();
      if (vuaTinh) {
        bieuThuc = "";
        vuaTinh = false;
      }
      bieuThuc += key;
      capNhatManHinh();
    } else if (key === "Enter" || key === "=") {
      event.preventDefault();
      tinhKetQua();
    } else if (key === "Escape" || key === "c" || key === "C") {
      event.preventDefault();
      xoaTatCa();
    } else if (key === "Backspace") {
      event.preventDefault();
      if (!vuaTinh && bieuThuc.length > 0) {
        bieuThuc = bieuThuc.slice(0, -1);
        capNhatManHinh(bieuThuc ? undefined : "0");
      }
    }
  });
})();
