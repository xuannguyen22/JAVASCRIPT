// Mảng số nguyên ban đầu
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// a) Tạo mảng mới chỉ chứa số chẵn
let evenNumbers = numbers.filter(function (number) {
    return number % 2 === 0;
});

console.log("Mảng số chẵn:", evenNumbers);

// b) Tạo mảng mới nhân đôi các số chẵn
let doubledEvenNumbers = evenNumbers.map(function (number) {
    return number * 2;
});

console.log("Mảng số chẵn sau khi nhân đôi:", doubledEvenNumbers);