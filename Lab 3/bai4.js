
function chuanHoaCau(str) {
    // Xóa khoảng trắng thừa đầu, cuối và trong câu
    str = str.trim();
    str = str.replace(/\s+/g, " ");

    // Chuyển toàn bộ thành chữ thường
    str = str.toLowerCase();

    // Viết hoa chữ cái đầu câu
    str = str.replace(/(^|[.!?]\s+)([a-z])/g, function(match, p1, p2) {
        return p1 + p2.toUpperCase();
    });

    return str;
}

let cau = prompt("Nhập một câu:");

let ketQua = chuanHoaCau(cau);

document.write(ketQua);
