(function () {
    function init() {
        const form = document.getElementById("frmClb");
        const hoTenInput = document.getElementById("hoTen");
        const maSvInput = document.getElementById("maSv");
        const emailInput = document.getElementById("email");
        const lopSelect = document.getElementById("lop");
        const camKetInput = document.getElementById("camKet");
        const ketQuaEl = document.getElementById("ketQua");
        const loiFormEl = document.getElementById("loiForm");

        const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        function setAriaInvalid(el, isInvalid) {
            el.setAttribute("aria-invalid", isInvalid ? "true" : "false");
        }

        function hideAlerts() {
            ketQuaEl.classList.add("d-none");
            ketQuaEl.textContent = "";
            loiFormEl.classList.add("d-none");
            loiFormEl.textContent = "";
        }

        function showError(message, focusEl) {
            ketQuaEl.classList.add("d-none");
            loiFormEl.textContent = message;
            loiFormEl.classList.remove("d-none");
            if (focusEl) {
                focusEl.focus();
            }
        }

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const hoTen = hoTenInput.value.trim();
            const maSv = maSvInput.value.trim();
            const email = emailInput.value.trim();
            const lop = lopSelect.value;

            const nameOk = hoTen.length >= 2;
            const idOk = /^\d+$/.test(maSv);
            const emailOk = EMAIL_REGEX.test(email);
            const pledgeOk = camKetInput.checked;

            setAriaInvalid(hoTenInput, !nameOk);
            setAriaInvalid(maSvInput, !idOk);
            setAriaInvalid(emailInput, !emailOk);
            setAriaInvalid(camKetInput, !pledgeOk);

            if (!nameOk) {
                showError("Vui lòng nhập họ và tên hợp lệ (tối thiểu 2 ký tự).", hoTenInput);
                return;
            }
            if (!idOk) {
                showError("Mã sinh viên chỉ được chứa chữ số và không để trống.", maSvInput);
                return;
            }
            if (!emailOk) {
                showError("Vui lòng nhập địa chỉ email hợp lệ (ví dụ: sv@tlu.edu.vn).", emailInput);
                return;
            }
            if (!pledgeOk) {
                showError("Vui lòng tick xác nhận cam kết tham gia sinh hoạt CLB.", camKetInput);
                return;
            }

            const selectedSkillEl = form.querySelector('input[name="kn"]:checked');
            const kyNang = selectedSkillEl ? selectedSkillEl.value : "HTML5 / CSS3";

            loiFormEl.classList.add("d-none");
            ketQuaEl.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
            ketQuaEl.classList.remove("d-none");
        });

        form.addEventListener("reset", function () {
            hideAlerts();
            [hoTenInput, maSvInput, emailInput, camKetInput].forEach(function (el) {
                setAriaInvalid(el, false);
            });
        });
    }

    document.addEventListener("DOMContentLoaded", init);
})();