/******** callback function ***********/
// let completeMessage = ()=>{
//   console.log('Task has completed !');
// }

// let sum = (num1, num2, completeMessage)=> {
//   let sum =  num1 + num2;
//   console.log(sum);
//   setTimeout(()=>{
//    completeMessage()
//   },2000)
// }
// sum(5, 7, completeMessage);

/**----------- Example -----------*/
// function greet(wish){
//   console.log(`${wish()}, Welcome to the JavaScript Cource`);
// }

// function sayHi(){
//   return 'Hi!'
// }

// function sayHello(){
//   return 'Hello'
// }

// function goodMorning(){
//   return 'Good Morning'
// }

// greet(sayHi);
// greet(sayHello);
// greet(goodMorning);

/*********** Function returning a function ************/
// function greet(message){
//   return function(wishes){
//    console.log(`${wishes}, ${message}`);
//   }
// }

// // const greeting = greet("I Hope you are doing well !");
// // greeting('Hello') 

// greet('Welcome to the Session')('Hi')

/*********** Higher Order Function *************/
// let sum = (a, b) => {
//   return a + b
// }

// let sumOfTwoNum = (sum, num1, num2)=> {
//  return sum(num1, num2)
// }
// console.log(sumOfTwoNum(sum, 6, 8));

/********** Function Currying ***********/
// function add (a){
//   return function (b){
//     return function (c){
//       return function (d){
//         return a + b + c + d
//       }
//     }
//   }
// }

// let result = add(5)(6)(7)(8);
// console.log(result);

// Example..............
// function power(b){
//   return function(a){
//     return a ** b;
//   }
// }

// const square = power(2);
// const cube = power(3)

// console.log(square(4));
// console.log(square(6));
// console.log(square(5));
// console.log(cube(2));


