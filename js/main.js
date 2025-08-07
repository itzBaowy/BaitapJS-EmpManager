// tạo mảng lưu danh sách nhân viên
var dsnv = [];
// tạo đối tượng
function NhanVien(tk, ten, email, mk, ngay, luongCB, chucVu, gioLam) {
    this.tk = tk;
    this.ten = ten;
    this.email = email;
    this.mk = mk;
    this.ngay = ngay;
    this.luongCB = Number(luongCB);
    this.chucVu = chucVu;
    this.gioLam = Number(gioLam);

    // Hàm tính tổng lương
    this.tongLuong = function () {
        if (this.chucVu === "Sếp") return this.luongCB * 3;
        if (this.chucVu === "Trưởng phòng") return this.luongCB * 2;
        return this.luongCB;
    };

    // Hàm xếp loại
    this.xepLoai = function () {
        if (this.gioLam >= 192) return "Xuất sắc";
        if (this.gioLam >= 176) return "Giỏi";
        if (this.gioLam >= 160) return "Khá";
        return "Trung bình";
    };
}
// hàm hiển thị danh sách ra bảng
function renderTable(dsnv) {
    var content = "";
    dsnv.forEach(function (nv, index) {
        content += `
            <tr>
                <td>${nv.tk}</td>
                <td>${nv.ten}</td>
                <td>${nv.email}</td>
                <td>${nv.ngay}</td>
                <td>${nv.chucVu}</td>
                <td>${nv.tongLuong()}</td>
                <td>${nv.xepLoai()}</td>
                <td>
                    <button class="btn btn-danger" onclick="xoaNV('${nv.tk}')">Xoá</button>
                </td>
            </tr>
        `;
    });
    document.getElementById("tableDanhSach").innerHTML = content;
}

// người dùng nhấn nút thêm người dùng
document.getElementById("btnThemNV").onclick = function () {
    // Lấy dữ liệu từ input
    var tk = document.getElementById("tknv").value;
    var ten = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var mk = document.getElementById("password").value;
    var ngay = document.getElementById("datepicker").value;
    var luongCB = document.getElementById("luongCB").value;
    var chucVu = document.getElementById("chucvu").value;
    var gioLam = document.getElementById("gioLam").value;

    // tạo đối tượng nhân viên mới
    var nv = new NhanVien(tk, ten, email, mk, ngay, luongCB, chucVu, gioLam);

    // thêm đối tượng nv vào mảng
    dsnv.push(nv);

    // hiển thị lại bảng
    renderTable(dsnv);

    // reset form
    document.querySelector("form").reset();
};

// hàm xoá nhân viên theo tài khoản
function xoaNV(tk) {
    dsnv = dsnv.filter(function (nv) {
        return nv.tk !== tk;
    });
    renderTable(dsnv);
}

// tìm kiếm theo loại nv
document.getElementById("btnTimNV").onclick = function () {
    var tuKhoa = document.getElementById("searchName").value.toLowerCase();

    var ketQua = dsnv.filter(function (nv) {
        return nv.xepLoai().toLowerCase().includes(tuKhoa);
    });

    renderTable(ketQua);
};
