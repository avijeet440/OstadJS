console.log("Js class is running");
// let variable
let name = "Avijeet";
console.log(name);
name = "Avijeet Singh";
console.log(name);

//operators
let a = 10;
let b = 20;
console.log(a + b);

console.log(5 > 3);

// if else
let age = 17;
if (age >= 18) {
  console.log("You are an adult.");
} else {
  console.log("You are not an adult.");
}

//else if
let marks = 85;
if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 80) {
  console.log("Grade B");
} else if (marks >= 60) {
  console.log("Grade C");
}

//Switch case
let day = 5;
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("tuesday");
    break;
  case 3:
    console.log("wednesday");
  default:
    console.log("Invalid day");
}

//for loop

for (let i = 0; i < 10; i++) {
  console.log(i);
}

//Data types

let num = 45; //number
let str = "Hello"; //sring
let isbool = true; //boolean = true or false
let x = null; // null
let y; //undefined
console.log(num);

//array data type
let arr = [1, 3, 4, 5, "hello", true];

console.log(arr);
let person = {
  name: "Avijeet",
  age: 22,
  city: "Delhi",
};
console.log(person);

// arithmeticOperators
let x1 = 10;
let y1 = 5;
y1 += 5;
console.log(x1 + y1);
console.log(x1 / y1);
console.log(x1 % y1);

//comparison operators
console.log(x1 >= y1);
console.log(x1 === y1);
console.log(x1 !== y1);

// logical operators
console.log(x1 > 5 && y1 <= 10);
console.log(x1 > 10 && y1 > 10);
console.log(x1 > 10 || y1 >= 10);
console.log(!(x1 > 10));

//loops

while (num < 50) {
  console.log(num);
  num++;
}
console.log(num);

let num2 = 1;
while (num2 <= 10) {
  console.log(num2 + ". Avijeet");
  num2++;
}

for (let i = 0; i < 10; i++) {
  console.log(i + ". Avijeet");
}

for (let i = 1; i <= 10; i++) {
  console.log("5 x " + i + " = " + i * 5);
}

for (let i = 1; i <= 5; i++) {
  for (let j = 1; j <= i; j++) {
    // process.stdout.write("*");
  }
  console.log(); // cleaner
}
// for (let i = 5; i <= 10; i++) {
//   for (let j = 1; j <= 10; j++) {
//     process.stdout.write(i + "x" + j + "=" + i * j);
//     console.log(i + "x" + j + "=" + i * j);
//   }
// }

let ft = ["Avijeet", " Singh", "Javascript"];
for (let i = 0; i < ft.length; i++) {
  console.log(ft[i]);
}

let ft2 = ["Avijeet", "Singh", "JavaScript"];
for (let i of ft2) {
  console.log(i);
}

let person2 = {
  name: "Avijeet",
  age: 23,
  city: "Delhi",
};
for (let key in person2) {
  console.log(key + ": " + person2[key]);
}
console.log("End of js practice- 2/04/2026");
