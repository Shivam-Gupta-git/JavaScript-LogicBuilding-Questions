/******** Pure Function **********/

/**------- Pure function examples ---------*/
// function sum(num1, num2){
//   return num1 + num2;
// }
// console.log(sum(2, 4)); //6
// console.log(sum(5, 7)); //12

/**------ Impure function examples --------*/
// 1. Depends on outside data (different output for same input)

// let discount = 10;
// let calculateDis = (price)=> {
//   return price - discount;
// }
// console.log(calculateDis(100)); //90
// console.log(calculateDis(230)); //220

// 2. Changes outside data (side effect)
// let count = 0;
// let increment = () => {
//   count++;
// }
// increment()
// increment()
// increment()
// increment()
// console.log(count);

