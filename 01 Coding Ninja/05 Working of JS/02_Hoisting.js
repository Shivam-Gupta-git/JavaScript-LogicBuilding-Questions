/**----------- 1. var is hoisted (value is undefined) --------------*/
// console.log(a); // undefine
// var a = 10;
// console.log(a); // 10

/**---------- 2. Function declarations are fully hoisted ----------*/
// sayHi() // "Hi!" (works before the definition)

// function sayHi(){
//   console.log('Hi');
// }

/**------- 3. let and const are hoisted, but not usable (Temporal Dead Zone) ----------*/
// console.log(num1); // ReferenceError
// let num1 = 20;

// console.log(num2); // ReferenceError
// const num2 = 30;

/**-------- 4. Function expressions and arrow functions are NOT fully hoisted ----------*/
// greet1()  // ReferenceError
// let greet1 = function(){
//   console.log('Hello');
// }

// greet2()  // ReferenceError
// let greet2 = () => {
//   console.log('Hello');
// }

