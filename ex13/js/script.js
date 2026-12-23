const anhChuSo = {
    gioChuc: document.getElementById("giochuc"),
    gioDonVi: document.getElementById("giodonvi"),
    phutChuc: document.getElementById("phutchuc"),
    phutDonVi: document.getElementById("phutdonvi"),
    giayChuc: document.getElementById("giaychuc"),
    giayDonVi: document.getElementById("giaydonvi")
};
const loiChao = document.getElementById("loi-chao");

function capNhatChuSo(anh, so) {
    anh.src = `images/0${so}.gif`;
    anh.alt = String(so);
}

function capNhatLoiChao(gio) {
    let loiChaoText;

    if (gio < 12) {
        loiChaoText = "Chào buổi sáng!";
    } else if (gio < 18) {
        loiChaoText = "Chào buổi chiều!";
    } else {
        loiChaoText = "Chào buổi tối!";
    }

    loiChao.textContent = loiChaoText;
}

function capNhat() {
    const thoiGian = new Date();
    const gio = thoiGian.getHours();
    const phut = thoiGian.getMinutes();
    const giay = thoiGian.getSeconds();

    capNhatChuSo(anhChuSo.gioChuc, Math.floor(gio / 10));
    capNhatChuSo(anhChuSo.gioDonVi, gio % 10);
    capNhatChuSo(anhChuSo.phutChuc, Math.floor(phut / 10));
    capNhatChuSo(anhChuSo.phutDonVi, phut % 10);
    capNhatChuSo(anhChuSo.giayChuc, Math.floor(giay / 10));
    capNhatChuSo(anhChuSo.giayDonVi, giay % 10);
    capNhatLoiChao(gio);
}

capNhat();
setInterval(capNhat, 1000);
