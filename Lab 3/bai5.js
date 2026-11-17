
function calculator(a, b, phepTinh) {
    switch (phepTinh) {
        case "+":
            return a + b;

        case "-":
            return a - b;

        case "*":
            return a * b;

        case "/":
            if (b == 0) {
                return "Không thể chia cho 0";
            }
            return a / b;

        default:
            return "Phép tính không hợp lệ";
    }
}

// Nhập dữ liệu
let a = Number(prompt("Nhập số thứ nhất:"));
let b = Number(prompt("Nhập số thứ hai:"));
let phepTinh = prompt("Nhập phép tính (+, -, *, /):");

// Gọi hàm
let ketQua = calculator(a, b, phepTinh);

// In kết quả
document.write("Kết quả: " + ketQua);
