/********** IIFE *********/

/**--- 1. Normal function -----*/
// (function(){
//   console.log("I run immediately!");
// })();

/**--- Arrow function -----*/
// (()=>{
//   console.log('IIFE with arrow function');
// })();

/**--- With parameters ----*/
// (function(a, b){
//   console.log(a + b);
// })(4, 6);

/**--- with return value ---*/
// let sum = (function(a, b){
//   return a + b
// })(10, 2)
// console.log(sum);

// --------------------------------------
// const user = (function(){
//   const userData = {
//     userName: 'Rohan',
//     userAge: 22
//   }

//   function getName(){
//     console.log(userData.userName);
//   }
//   function updateAge(age){
//     console.log(userData.userAge + age);
//   }

//   return {getName, updateAge};
// })();


// user.getName();
// user.updateAge(5);
