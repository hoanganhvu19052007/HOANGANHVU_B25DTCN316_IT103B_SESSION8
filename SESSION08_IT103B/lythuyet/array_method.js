const number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < number.length; i++) {
  if (number[i] == 9) {
    break;
  }
  console.log(number[i]);
}
// sử dụng forEach
number.forEach((number, index, array) => {
  console.log(number, index, array);
});

// bài toán lọc cac phần tử trong mảng number có giá trị chẵn, trả về một mảng có giá trị chẵn đó
let newArray = [];
for (let i = 0; i < number.length; i++) {
  if (number[i] % 2 === 0) {
    newArray.push(number[i]);
  }
}
console.log(newArray);

// cách sư dụng filter: sử dụng để duyệt qua mảng, sử lý logic theo điều kiện và trả về 1 mảng mới
//có các phần tử thỏa mãn đk

const newNumber = number.filter((element) => element % 2 === 0);
console.log(newNumber);

// Bài toán : Biến đổi mảng number thành một mảng mới có format: ["Số thứ tự 1, Số thứ tự 2"...]
let convertNumber = [];
for (let i = 0; i < number.length; i++) {
  convertNumber.push(` Số thứ tự ${number[i]}`);
}
console.log(convertNumber);

// sử dụng map(): sử dụng duyệt các phần tử của mảng ; Trả về 1 mảng mới có số lượng phần tử "Bằng với " số lượng
// phần tử  của mảng cũ  (Tuy nhiên đã được định dạng và chỉnh sửa)

const mapNumber = number.map((element) => ` Số thứ tự ${element}`);

console.log(mapNumber);

// kiểm tra xem lớp CNTT 4 có phải lớp học tốt hay không (ĐK điểm >= 8)
const scores = [8, 9, 10, 10, 8];
const checkResult = (scores) => {
  for (let i = 0; i < scores.length; i++) {
    if (scores[i] < 8) {
      return false;
    }
  }
  return true;
};
console.log(checkResult(scores));

// every : dùng để duyệt qua các phần tử của mảng ( Nếu chỉ cần 1 phần tử sai thì trả về false, còn nếu tất cả đúng thì trả về true)
const result = scores.every((element) => element >= 8);
console.log(result);

// some : duyệt qua các phần tử của mảng ( Nếu chỉ 1 phần tử đúng thì trả về true, trả về false nếu tất cả dều sai)

scores.some((element) => element < 8);

// reduce
let total = 0;
for (let i = 0; i < number.length; i++) {
  total += number[i];
}

console.log(total);

const newTotal = number.reduce((previousValue, currentValue) => {
  return previousValue + currentValue;
}, {});
console.log(newTotal);
