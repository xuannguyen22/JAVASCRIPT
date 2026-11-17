
function tinhLuong(chucVu, ngayCong) {
    let luongCoBan = 5000000;
    let ngayCongQuyDinh = 24;
    let heSo;

    if (chucVu == "intern") {
        heSo = 1.0;
    } else if (chucVu == "staff") {
        heSo = 1.5;
    } else if (chucVu == "senior") {
        heSo = 2.0;
    } else if (chucVu == "manager") {
        heSo = 3.0;
    } else {
        return "Chức vụ không hợp lệ";
    }

    let luong = heSo * ngayCong * luongCoBan / ngayCongQuyDinh;

    return luong;
}

let chucVu = prompt("Nhập chức vụ:");
let ngayCong = Number(prompt("Nhập số ngày công:"));

let ketQua = tinhLuong(chucVu, ngayCong);

document.write("Lương của bạn là: " + ketQua + " đồng");
