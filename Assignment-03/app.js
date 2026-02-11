console.log("Hello world!");


// /* Section 1: Set & Map */

// // --- Task 1.1: Set Behavior Investigation ---


// const mySet = new Set();

// // Adding values into Set...!

// mySet.add(10);
// mySet.add(10); // duplicate
// mySet.add("hello");
// mySet.add(true);

// const obj = { name: "Ali" };
// const arr = [1, 2, 3];

// mySet.add(obj);
// mySet.add(arr);

// console.log("Check size after adding values:", mySet.size);
// console.log("All set values:", mySet);

// // Modifying object inside Set...!
// obj.name = "Ahmed";

// // Set after modifying object:
// console.log(mySet);


// // --- Task 1.2: Map vs Object ---


// const objData = {};
// objData["name"] = "Usman";
// objData[10] = "number key";

// console.log("Plain Object Output:", objData);

// const mapData = new Map();

// mapData.set("name", "Usman");
// mapData.set(10, "number key");
// mapData.set(true, "boolean key");

// console.log("Map Output:", mapData);
// console.log("Map get key 10:", mapData.get(10));



// /*  Section 2: Default Parameters */

// // --- Task 2.1: Default Value Traps ---


// function testDefault(a = 5) {
//   console.log("Input:", a);
// }

// testDefault();
// testDefault(undefined);
// testDefault(null);
// testDefault(10);


// // --- Task 2.2: Defaults with Function & Object ---


// function demo(fn = () => console.log("Default Function Executed"), obj = { count: 1 }) {
//   fn();
//   obj.count++;
//   console.log("Object value:", obj);
// }

// demo();



// /* Section 3: First-Class & Higher-Order Functions */

// // --- Task 3.1: Functions as Data ---


// function greet() {
//   return "Hello";
// }

// const store = greet;

// function caller(fn) {
//   console.log("Caller Output:", fn());
// }

// function outer() {
//   return function () {
//     return "Returned Function";
//   };
// }

// caller(store);

// const returnedFn = outer();
// console.log("Returned Function Output:", returnedFn());


// // --- Task 3.2: Higher Order Function ---


// function repeat(fn, times) {
//   for (let i = 1; i <= times; i++) {
//     fn(i);
//   }
// }

// repeat((n) => {
//   console.log("Function Run Count:", n);
// }, 5);



// /* Section 4: Callback Functions */

// // --- Task 4.1: Synchronous Callback Flow ---


// function step1(cb) {
//   console.log("Step 1 Started");
//   cb();
// }

// function step2(cb) {
//   console.log("Step 2 Started");
//   cb();
// }

// function step3() {
//   console.log("Step 3 Finished");
// }

// step1(() => {
//   step2(() => {
//     step3();
//   });
// });


// // --- Task 4.2: Asynchronous Callback Observation ---


// console.log("Start Time:", Date.now());

// setTimeout(() => {
//   console.log("Executed After 2 Seconds:", Date.now());
// }, 2000);

// console.log("End Time:", Date.now());



/* Final Project: JavaScript Task Runner App */


const tasks = new Map();

function addTask(name, fn) {
  tasks.set(name, fn);
}

function runTasks(delay = 1000) {
  tasks.forEach((task, name) => {
    console.log("Running:", name);

    setTimeout(() => {
      task();
    }, delay);
  });
}

addTask("Task 1", () => console.log("Task 1 Completed"));
addTask("Task 2", () => console.log("Task 2 Completed"));
addTask("Task 3", () => console.log("Task 3 Completed"));

runTasks(1500);

