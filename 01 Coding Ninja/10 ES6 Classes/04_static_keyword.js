/******** static Keyword *********/
/** 1. Static method----------------------*/

// class MathHelper {
//   static square(n) {
//     return n * n;
//   }
// }

// console.log(MathHelper.square(4));   // 16

// // const m = new MathHelper();
// // console.log(m.square);      // undefined (object can't access it)         
// // m.square(4);                // TypeError: m.square is not a function

/*** 2. Static property--------------------*/
// class Counter{
//   static count = 0;
//   constructor(){
//     Counter.count ++;
//   }
// }

// new Counter();
// new Counter();

// console.log(Counter.count); // 2
