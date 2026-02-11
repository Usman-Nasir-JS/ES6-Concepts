console.log("Hello world!");


// /* Section 1 – Array Methods */

// // --- Task 1.1: map vs forEach vs reduce ---


// const numbers = [1, 2, 3, 4];

// // with map
// const mapResult = numbers.map((num, i) => {    
//   console.log("map step:", i, num);
//   return num * 2;
// });

// console.log("map result:", mapResult);

// // with forEach
// const forEachResult = [];

// numbers.forEach((num, i) => {
//   console.log("forEach step:", i, num);
//   forEachResult.push(num * 2);
// });

// console.log("forEach result:", forEachResult);

// // with reduce
// const reduceResult = numbers.reduce((acc, num, i) => {

//     console.log("reduce step:", i, "acc:", acc, "num:", num);
//     acc.push(num * 2);
//     return acc;

// }, []);

// console.log("reduce result:", reduceResult);


// // --- Task 1.2: filter + reduce ---


// const nums = [10, 15, 20, 25, 30];

// let filtered = nums.filter(n => n > 15); // < 25 (Greaterthen)
// console.log("Filtered Lessersthen 15:", filtered);

// let sum = filtered.reduce((acc, n) => acc + n);
// console.log("Sum:", sum);


// // --- Task 1.3 – Custom map ---


// function myMap(arr, callback) {
//   const result = [];

//   for (let i = 0; i < arr.length; i++) {
//     console.log("callback executed at index:", i);
//     result.push(callback(arr[i], i));
//   }

//   return result;
// }

// const data = [2, 4, 6];
// const myMapResult = myMap(data, num => num * 3);

// console.log("My Map Output:", myMapResult);
// console.log("Real Map Output:", data.map(n => n * 3));



/* Section 2 – Behind the Scenes */

// --- Task 2.1: Hoisting ---


// try {
//   console.log(a);
// } catch {
//   console.log("Error accessing let variable before declaration");
// }

// var x = 10;
// let a = 20;

// test();

// function test() {
//   console.log("Function hoisted successfully");
// }


// --- Task 2.2 – Call Stack ---


// function one() {
//   console.log("Enter one");
//   two();
//   console.log("Exit one");
// }

// function two() {
//   console.log("Enter two");
//   three();
//   console.log("Exit two");
// }

// function three() {
//   console.log("Enter three");
//   console.log("Exit three");
// }

// one();

// setTimeout(() => {
//   console.log("Async function executed");
// }, 1000);


// --- Task 2.3 – Closure ---


// function counter() {
//   let count = 0;

//   return function () {
//     count++;
//     console.log("Count:", count);
//   };
// }

// const myCounter = counter();

// myCounter();
// myCounter();
// myCounter();


// /* Section 3 – Destructuring */


// const user = { myName: "Usman", age: 20 };
// const { myName, age, city = "Karachi" } = user;

// console.log(myName, age, city);


// // --- Task 3.2 – Rest Operator ---


// function sumAll(...nums) {
//   return nums.reduce((acc, n) => acc + n, 0);
// }

// console.log(sumAll(1, 2));
// console.log(sumAll(1, 2, 3, 4));


// // --- Task 3.3 – Spread & Reference ---


// const obj1 = { name: "Ali", address: { city: "Karachi" } };

// const copy = { ...obj1 };
// const reference = obj1;

// copy.address.city = "Lahore";

// console.log("Original:", obj1.address.city);
// console.log("Copy:", copy.address.city);
// console.log("Reference:", reference.address.city);



/* Final Mini Project */


function createProcessor() {
  return function (data) {

    const filtered = data.filter(p => p.price > 100);

    const mapped = filtered.map(p => ({
      ...p,
      price: p.price * 1.1
    }));

    const total = mapped.reduce((acc, p) => acc + p.price, 0);

    console.log("Filtered:", filtered);
    console.log("Mapped:", mapped);
    console.log("Total:", total.toFixed(2));
  };
}

const products = [
  { name: "Pen", price: 50 },
  { name: "Book", price: 150 },
  { name: "Bag", price: 300 }
];

const processor = createProcessor();

processor(products);
