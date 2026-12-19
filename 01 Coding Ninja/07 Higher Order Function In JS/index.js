/*********** Higher Order Function *************/
// let sum = (a, b) => {
//   return a + b
// }

// let sumOfTwoNum = (sum, num1, num2)=> {
//  return sum(num1, num2)
// }
// console.log(sumOfTwoNum(sum, 6, 8));

/*********** map() function ************/
// const inputs = [2, 3, 4, 6, 7, 5];

// const sqrNum = inputs.map((num) => num * num);
// console.log(sqrNum);

// Example.................
// let productItems = [
//   {
//     id: 1, 
//     name: 'Laptop',
//     price: 12000
//   },
//   {
//     id: 2,
//     name: 'Phone',
//     price: 6000,
//   },
//   {
//     id: 3,
//     name: 'HeadPhones',
//     price: 1999
//   }
// ]

// let productName = productItems.map(product => product.name);
// console.log(productName);

// add discounted Price...................
// let discountedProducts = productItems.map((product)=>({
//   ...product,
//   discountedPrice: product.price * 0.9,
// }))
// console.log(discountedProducts);

// add tags.......................
// let tags = productItems.map((product) => ({
//   ...product,
//   tags: product.price > 10000 ? 'Premimum' : 'Budget'
// }))
// console.log(tags);

/*********** reduce() function ************/
// let numbers = [1, 3, 5, 2, 6, 7];
// let sum = numbers.reduce((total, num) => total + num, 0);
// console.log(sum);

// Q. What will be the output
// const number = [];
// const sum = number.reduce((accumulator, currentValue) => accumulator + currentValue, 5);
// console.log(sum); // 5

/*********** filter() function ***********/
// let number = [1, 4, 5, 2, 3, 7];
// let newNum = number.filter(num => num >= 5);
// console.log(newNum);

// anoter example ---------------------
// let numbers = [-1, 3, 5, -4, 2, -2, -5, 7];
// let getNegativeNum = numbers.filter(num => num < 0);
// console.log(getNegativeNum);

/********** find(), findIndex() function *************/
// let numbers = [11, 43, 24, 65, 45, 56];
// let findNUmber = 43;

// let find1 = numbers.find((num) => num == findNUmber);
// console.log(find1);

// let find2 = numbers.findIndex((num) => num == findNUmber);
// console.log(find2);


let user = {
  name: "Shivam"
};

function greet() {
  console.log("Hello", this.name);
}

let boundGreet = greet.bind(user);
boundGreet(); 