const ketQua = document.getElementById("ket-qua");
const elNam = ketQua.querySelector(".nam");
const elThang = ketQua.querySelector(".thang");
const elNgay = ketQua.querySelector(".ngay");
const elThu = ketQua.querySelector(".thu");

const loiChao = document.getElementById("loi-chao");
const form = document.getElementById("form-lich");
const oNgay = document.getElementById("o-ngay");
const oThang = document.getElementById("o-thang");
const oNam = document.getElementById("o-nam");
const thongBaoLoi = document.getElementById("loi");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", {
  weekday: "long",
  timeZone: "UTC",
});

function layThu(ngayThang) {
  const thu = dinhDangThu.format(ngayThang);
  return thu.charAt(0).toLocaleUpperCase("vi-VN") + thu.slice(1);
}

function hienThiLich(ngay, thang, nam) {
  const ngayThang = new Date(Date.UTC(nam, thang - 1, ngay));

  if (
    ngayThang.getUTCFullYear() !== nam ||
    ngayThang.getUTCMonth() !== thang - 1 ||
    ngayThang.getUTCDate() !== ngay
  ) {
    return false;
  }

  elNam.textContent = nam;
  elThang.textContent = `Tháng ${thang}`;
  elNgay.textContent = ngay;
  elThu.textContent = layThu(ngayThang);
  return true;
}

function capNhatLoiChao() {
  const gio = new Date().getHours();

  if (gio < 12) {
    loiChao.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao.textContent = "Chào buổi chiều!";
  } else {
    loiChao.textContent = "Chào buổi tối!";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const giaTri = [oNgay, oThang, oNam].map((o) => o.value.trim());
  if (giaTri.some((value) => value === "")) {
    thongBaoLoi.textContent = "Vui lòng nhập đủ Ngày, Tháng, Năm.";
    return;
  }

  const [ngay, thang, nam] = giaTri.map(Number);
  if (![ngay, thang, nam].every(Number.isInteger)) {
    thongBaoLoi.textContent = "Ngày, tháng, năm phải là số nguyên.";
    return;
  }

  if (nam < 1000 || nam > 9999) {
    thongBaoLoi.textContent = "Năm phải có 4 chữ số (từ 1000 đến 9999).";
    return;
  }

  if (hienThiLich(ngay, thang, nam)) {
    thongBaoLoi.textContent = "";
  } else {
    thongBaoLoi.textContent = `Ngày ${ngay}/${thang}/${nam} không tồn tại.`;
  }
});

const homNay = new Date();
const ngayHomNay = homNay.getDate();
const thangHomNay = homNay.getMonth() + 1;
const namHomNay = homNay.getFullYear();

oNgay.value = ngayHomNay;
oThang.value = thangHomNay;
oNam.value = namHomNay;

hienThiLich(ngayHomNay, thangHomNay, namHomNay);
capNhatLoiChao();
