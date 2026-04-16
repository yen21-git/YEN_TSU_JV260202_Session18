let students = [
    { id: 1, name: "Nguyễn Văn A", gender: "nam", age: 20, mark: 8 },
    { id: 2, name: "Trần Thị B", gender: "nữ", age: 21, mark: 9 },
    { id: 3, name: "Lê Văn C", gender: "nam", age: 22, mark: 7 }
];

// Giả sử học sinh đầu tiên có điểm cao nhất
let maxStudent = students[0];

// Duyệt mảng để tìm max
for (let i = 1; i < students.length; i++) {
    if (students[i].mark > maxStudent.mark) {
        maxStudent = students[i];
    }
}

// In ra kết quả
console.log("Học sinh có điểm cao nhất:" + maxStudent.name + " với điểm " + maxStudent.mark);
console.log(maxStudent);