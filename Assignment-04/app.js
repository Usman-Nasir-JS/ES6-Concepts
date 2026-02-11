console.log("Hello world!");


// /* Section 1: call, apply & bind */

// // --- Task 1.1 – Losing and Fixing this ---


// const user = {
//   name: "Usman Nasir",
//   sayName() {
//     console.log("My name is:", this.name);
//   }
// };

// user.sayName();

// const fun = user.sayName;

// fun(); // "empty" / undefined

// fun.call(user);


// // --- Task 1.2 – call vs apply ---


// function add(a, b, c) {
//   console.log("Sum:", a + b + c);
// }

// add.call(null, 2, 3, 4);
// add.apply(null, [2, 3, 4]);

// add.call(null, 10, 20, 30);
// add.apply(null, [10, 20, 30]);


// // --- Task 1.3 – bind and delayed execution ---


// const person = {
//   name: "Usman Nasir",
//   greet() {
//     console.log("Hello", this.name);
//   }
// };

// const sayHello = person.greet.bind(person);

// setTimeout(sayHello, 1000);



// /* Section 2: Closures */

// // --- Task 2.1 – Closure Proof ---


// function counter() {
//   let count = 0;

//   return function () {
//     count++;
//     console.log("Count:", count);
//   };
// }

// const c1 = counter();
// c1();
// c1();
// c1();


// // --- Task 2.2 – Independent Closures ---


// function factory() {
//   let value = 0;

//   return function () {
//     value++;
//     console.log("Value:", value);
//   };
// }

// const a = factory();
// const b = factory();

// a();
// a();

// b();
// b();



// /* Section 3: OOP in JavaScript */

// // --- Task 3.1 – Constructor Functions ---


// function StudentOne(name, age) {
//   this.name = name;
//   this.age = age;
// }

// StudentOne.prototype.intro = function () {
//   console.log("Hi I am", this.name, "and I am", this.age, "years old");
// };

// const s1 = new StudentOne("Abdullah", 18);
// const s2 = new StudentOne("Usman", 17);

// s1.intro();
// s2.intro();


// // --- Task 3.2 – ES6 Classes ---


// class StudentTwo {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   intro() {
//     console.log("Hi I am", this.name, "and I am", this.age, "years old");
//   }
// }

// const s3 = new StudentTwo("Sara", 21);
// const s4 = new StudentTwo("Ahmed", 23);

// s3.intro();
// s4.intro();


// // --- Task 3.3 – Inheritance & Method Overriding ---


// class Animal {
//   speak() {
//     console.log("Animal makes sound");
//   }
// }

// class Dog extends Animal {
//   speak() {
//     super.speak(); // calling parent method
//     console.log("Dog barks");
//   }
// }

// const d = new Dog();
// d.speak();



// /* Section 4: Asynchronous JavaScript */

// // --- Task 4.1 – Sync vs Async Execution ---


// console.log("Start");

// setTimeout(() => {
//   console.log("Timeout executed");
// }, 800);

// console.log("End");


// // --- Task 4.2 – Callback Hell Simulation ---


// setTimeout(() => {
//   console.log("Task 1");

//   setTimeout(() => {
//     console.log("Task 2");

//     setTimeout(() => {
//       console.log("Task 3");
//     }, 1000);

//   }, 1000);

// }, 1000);


// // --- Task 4.3 – Promises vs Callbacks ---


// function task(msg, delay) {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log(msg);
//       resolve();
//     }, delay);
//   });
// }

// task("Promise Task 1", 1000)

// .then(() => task("Promise Task 2", 1000))
// .then(() => task("Promise Task 3", 1000));



/* Final Project: Asynchronous Task Manager App */


class TaskManager {
  constructor() {
    let tasks = []; // Private variable (closure)

    // Add Task
    this.addTask = function (task) {
      tasks.push(task);
      console.log("Task added:", task);
    };

    // Run Tasks Asynchronously
    this.runTasks = function () {
      tasks.forEach((task, index) => {
        setTimeout(() => {
          console.log("Running:", task);
        }, index * 1000);
      });
    };
  }
}

const manager = new TaskManager();

manager.addTask("Learn JavaScript");
manager.addTask("Practice React");
manager.addTask("Build Project");

manager.runTasks();

