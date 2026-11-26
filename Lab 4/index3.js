
const students = [
    { name: "An", score: 8.2 },
    { name: "Bình", score: 7.5 },
    { name: "Chi", score: 9.1 },
    { name: "Duy", score: 6.8 },
    { name: "Hà", score: 8.7 },
    { name: "Khánh", score: 5.9 },
    { name: "Lan", score: 7.8 },
    { name: "Minh", score: 9.4 },
    { name: "Ngọc", score: 6.5 },
    { name: "Quân", score: 8.0 }
];

// a. Lọc học sinh có điểm > 8
let goodStudents = students.filter(function(student) {
    return student.score > 8;
});
console.log("a. Học sinh điểm trên 8:", goodStudents);

// b. Tìm học sinh có điểm cao nhất
let maxStudent = students.reduce(function(max, student) {
    if (student.score > max.score) {
        return student;
    }
    return max;
});
console.log("b. Học sinh điểm cao nhất:", maxStudent);

// c. Tính điểm trung bình cả lớp
let totalScore = students.reduce(function(total, student) {
    return total + student.score;
}, 0);

let average = totalScore / students.length;
console.log("c. Điểm trung bình:", average);

// d. Tạo mảng mới chỉ chứa tên học sinh
let studentNames = students.map(function(student) {
    return student.name;
});
console.log("d. Danh sách tên:", studentNames);

// e. Sắp xếp danh sách theo điểm giảm dần
let sortedStudents = [...students].sort(function(a, b) {
    return b.score - a.score;
});
console.log("e. Sắp xếp điểm giảm dần:", sortedStudents);
