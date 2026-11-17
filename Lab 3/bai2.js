//Hàm dùng để tính tiền điện
function tinhTienDien(kwh) {
    let tienDien = 0;

    if (kwh <= 50) {
        tienDien = kwh + 1800;
    }
    else if (kwh <= 100) {
        tienDien = 50 * 18000 + (kwh - 50 ) * 2300;
    }
    else {
        tienDien = 50 * 1800 + 50 * 2300 + (kwh - 100) * 3000;
    }
    return tienDien;
}
// Ta gọi hàm để tính tiền điện
console.log("Tiền điện:" , tinhTienDien(120), "đồng");

//Tính số điện khi ta biết tiền điện là 910.000đ
let tien = 910000;
let soDien;

if(tien <= 9000) {
    soDien = tien / 1800;
}
else if (tien <= 205000) {
    soDien = 50 + (tien - 90000) / 2300;
}
else {
    soDien = 100 + (tien - 205000) / 3000;
}
console.log("Số điện đã sử dụng:", soDien, "kwh");