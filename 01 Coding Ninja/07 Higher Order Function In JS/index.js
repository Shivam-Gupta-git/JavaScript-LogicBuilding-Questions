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
let productItems = [
  {
    id: 1, 
    name: 'Laptop',
    price: 12000
  },
  {
    id: 2,
    name: 'Phone',
    price: 6000,
  },
  {
    id: 3,
    name: 'HeadPhones',
    price: 1999
  }
]

let productName = productItems.map(product => product.name);
// console.log(productName);

// add discounted Price...................
let discountedProducts = productItems.map((product)=>({
  ...product,
  discountedPrice: product.price * 0.9,
}))
// console.log(discountedProducts);

// add tags.......................
let tags = productItems.map((product) => ({
  ...product,
  tags: product.price > 10000 ? 'Premimum' : 'Budget'
}))
console.log(tags);