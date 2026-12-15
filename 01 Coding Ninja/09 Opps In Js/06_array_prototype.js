/********* Array Prototype ***********/
// const numbers = [1, 2, 3, 4, 5];
// console.log(numbers.__proto__);

// console.log(numbers.__proto__ === Array.prototype);          // true
// console.log(Array.prototype.__proto__ === Object.prototype);  // true
// console.log(Object.prototype.__proto__);                 // null (end of chain)

/******** Object.create *********/
// const car = {
//   getDetails(name){
//    console.log(`Your Car is ${name}`);
//   }
// }

// const car1 = Object.create(car);
// const car2 = Object.create(car)

// car1.getDetails('Audi')
// car2.getDetails('BMW')
// console.log(car);
// console.log(car1.__proto__);

// Example-----------------\
let parent = {name: 'parent', children: []};
console.log(parent);

let child1 = Object.create(parent);
console.log('child1', child1);

child1.name = 'child1'
child1.children.push(child1.name) // child1

