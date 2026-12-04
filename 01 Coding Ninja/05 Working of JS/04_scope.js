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