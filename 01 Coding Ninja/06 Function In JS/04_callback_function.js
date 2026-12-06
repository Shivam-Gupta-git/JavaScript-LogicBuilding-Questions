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

let sum = (a, b) => {
  return a + b
}

let sumOfTwoNum = (sum, num1, num2)=> {
 return sum(num1, num2)
}
console.log(sumOfTwoNum(sum, 6, 8));