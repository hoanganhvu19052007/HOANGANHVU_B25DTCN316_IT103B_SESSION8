const sum = (a, b) => {
  return a + b;
};
// hàm nhận vào một hàm khác
console.log("Sum = ", sum(10, 20));

function greet(name) {
  return ` Hello ${name}`;
}

function processUserInput(callback) {
  const name = "RE";
  console.log(callback(name));
}
processUserInput(greet);

// hàm trả về một hàm khác
function multiplyBy(x) {
  return function (y) {
    return x * y;
  };
}
const double = multiplyBy(2);

console.log(double(5));

// callback
function sayHello(name) {
  // name = "RE"
  console.log("Hello " + name);
}
function processUser(callback) {
  const name = "RE";
  callback(name); // <=> sayHello (name)
}
processUser(sayHello);

