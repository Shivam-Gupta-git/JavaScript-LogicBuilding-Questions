/**------- scope in JS --------*/

/********** Types of Scope **********/
/**1. Global Scope: declared outside any function or block. Accessible everywhere. */
// let city = 'Patna' // global
// function show(){
//   console.log(city); // Patna (accessible inside)
// }
// show();
// console.log(city); // Patna

/**2. Function Scope: variables declared inside a function stay inside it (var, let and const all follow this). */
// function test (){
//   let num1 = 10;
//   let num2 = 20;
//   console.log(num1); // 10
//   console.log(num2); // 20
// }
// test()

// console.log(num1); // ReferenceError
// console.log(num2); // ReferenceError

/**3. Block Scope: let and const are limited to the { } block (if, for, while, etc.). var ignores block scope. */
// if(true){
//   let x = 10;
//   const y = 20;
//   var z = 30;
// }
// console.log(z); // 30
// console.log(x); // ReferenceError
// console.log(y); // ReferenceError

/**4. Scope Chain */
// let a = 'global';
// function outer(){
//   let b = 'outer';

//   function inner(){
//     let c = 'inner';
//     console.log(a, b, c);
//   }
//   inner();
// }
// outer();

// Example: 2-----------------------------
// let userName = 'rohan';
// function show(){
//   let a = 'inner';
//   console.log(a); // inner
// }
// show();
// console.log(userName); // rohan

// Example: 3
// function bad(){
//   oops = 5;  // let/const/var nahi likha
// }
// bad();
// console.log(oops); // 5 (global ban gaya!)

// Example: 3------------------
// var a = 10;
// let b = 20;
// const c = 30;

// function print(){
//   var a = 'ten';
//   let b = 'twenty';

//   console.log('*********** Inside Print Function **********');
//   console.log(a); // ten
//   console.log(b); // twenty
//   console.log(c); // 30

//   console.log('******** ********');

//   function innerFunction(){
//     var a = 'inner10';
//     console.log('******* inside Inner10 Function **********');
//     console.log(a); // inner10
//     console.log(b); // twenty
//     console.log(c); // 30
//   }
//   innerFunction()
// }
// console.log('********* globl variable print ************');
// console.log(a); // 10
// console.log(b); // 20
// console.log(c); // 30
// print()

/**------- more the let, var and const -----------*/
// var a = 10;
// console.log(a); // 10

// var a = 20;
// console.log(a); // 20 (in var redecleration is allow after declear in same scope)

// let b = 20; 
// console.log(b); // 20

// let b = 50;
// console.log(b); // SyntaxError (in let redecleration is not allow after decleration in same scope)

// Q. what will be the output
// var x = 10;
// let x = 10;
// console.log(x)


/******* Practice Questions ********/
// let a = 10;
// function test(){
//   let b = 20;
//   console.log(a); // 10
//   console.log(b); // 20
// }
// test()


// function outer() {
//   userName = test;
//   function inner() {
//     let age = 22; 
//   }
//   console.log(age); // ReferenceError
// }
// outer() 



// let x = 100;
// function first() {
//     let x = 200;
//     function second() {
//         console.log(x);  // 200
//     }
//     second();
// }
// first();



// let language = "JavaScript";
// function show() {
//     console.log(language);  // JavaScript
// }
// function display() {
//     let language = "React";
//     show();
// }
// display();


