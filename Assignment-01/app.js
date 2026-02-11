console.log("Hello world!");


// /* SECTION 1 — var vs let vs const */

// /* --- Task 1.1 : Scope Exploration --- */


// console.log("Before var -> value:", valueOne);

// var valueOne = 10;
// console.log("After var -> value:", valueOne);


// // console.log("Before let -> value:", valueTwo); // Error

// let valueTwo = 99;
// console.log("After let -> value:", valueTwo);


// // console.log("Before const -> value:", valueThree); // Error

// const valueThree = 500;
// console.log("After const -> value:", valueThree);


// /* --- Task 1.2 : Redeclaration & Reassignment --- */


// try {
//     var alpha = 5;
//     var alpha = 20;
//     console.log("var redeclare success ->", alpha);
// } 
// catch (err) {
//     console.log("var redeclare failed");
// }

// try {
//     let beta = 7;
//     // let beta = 15; // Error
//     console.log("let redeclare success", beta);
// } 
// catch (err) {
//     console.log("let redeclare failed ->", err.message);
// }

// const box = { total: 3 };

// try {
//     box.total = 99;
//     console.log("const object modification success ->", box);
// } 
// catch (err) {
//     console.log("const modification failed");
// }


// // /* --- Task 1.3 : Loop Behavior --- */


// for (var i = 1; i <= 3; i++) {
//     setTimeout(() => {
//         console.log("var loop ->", i);
//     }, 1000);
// }

// for (let j = 1; j <= 3; j++) {
//     setTimeout(() => {
//         console.log("let loop ->", j);
//     }, 2000);
// }

// for (const k of [1, 2, 3]) {
//     setTimeout(() => {
//         console.log("const loop ->", k);
//     }, 3000);
// }

// setTimeout(() => {
//     console.log("All loops finished");
// }, 3500);



// /* SECTION 2 — Template Literals */

// // /* --- Task 2.1 : Dynamic Message Generator --- */


// function generateReport(name, course, progress) {
//     return `
//         Student Name : ${name}
//         Course       : ${course}
//         Progress     : ${progress}%
//         Status       : ${progress >= 50 ? "On Track" : "Needs Improvement"}
//     `;
// }

// console.log(generateReport("Usman Nasir", "React", 78));


// // /* --- Task 2.2 : Conditional Templates --- */


// let marks = 79;

// let resultMessage = `
//     Marks : ${marks}
//     Result: ${marks >= 50 ? "PASS" : "FAIL"}
//     Grade : ${marks >= 80 ? "A" : marks >= 60 ? "B" : "C"}
// `;

// console.log(resultMessage);



// /* SECTION 3 — Arrow Functions */

// // /* --- Task 3.1 : Arrow vs Regular Function --- */


// const profile = {
//     name: "Usman Nasir",

//     normalFunc: function () {
//         console.log("Normal function this ->", this.name);
//     },

//     arrowFunc: () => {
//         console.log("Arrow function this ->", this.name);
//     }
// };

// profile.normalFunc();
// profile.arrowFunc();


// // /* --- Task 3.2 : Implicit vs Explicit Return --- */


// const nums = [2, 4, 6];

// const implicit = nums.map(n => n * 2);
// const explicit = nums.map(n => {
//     return n * 2;
// });

// console.log("Implicit return ->", implicit);
// console.log("Explicit return ->", explicit);


// // /* --- Task 3.3 : Arrow in Callbacks --- */


// setTimeout(function () {
//     console.log("Normal callback executed");
// }, 4000);

// setTimeout(() => {
//     console.log("Arrow callback executed");
// }, 4500);



// /* SECTION 4 — Iterators & for..of */

// // /* --- Task 4.1 : Custom Iterable --- */


// const counter = {
//     start: 1,
//     end: 5,

//     [Symbol.iterator] () {
//         let current = this.start;
//         let end = this.end;

//         return {
//             next() {
//                 if (current <= end) {
//                     return { value: current++, done: false };
//                 }
//                 return { done: true };
//             }
//         };
//     }
// };

// for (let num of counter) {
//     console.log("Iterator value ->", num);
// }


// // /* --- Task 4.2 : Loop Comparison --- */


// const stack = ["JS", "React", "Node"];

// for (let i = 0; i < stack.length; i++) {
//     console.log("for ->", stack[i]);
// }

// for (let index in stack) {
//     console.log("for...in ->", index, stack[index]);
// }

// for (let item of stack) {
//     console.log("for...of ->", item);
// }


// // /* --- Task 4.3 : Real World Scenario --- */


// const playlist = ["Track 1", "Track 2", "Track 3"];

// for (let song of playlist) {
//     console.log(`Now Playing -> ${song}`);
// }



/* FINAL CHALLENGE — Mini JavaScript Analyzer */


const declarations = ["var score", "let total", "const limit"];

for (let item of declarations) {
    const [type, name] = item.split(" ");

    console.log(`
        Variable Type : ${type}
        Variable Name : ${name}
        Status        : Analyzed Successfully
    `);
}
