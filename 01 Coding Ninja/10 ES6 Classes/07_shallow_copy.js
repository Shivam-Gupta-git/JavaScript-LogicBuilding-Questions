/************ shallow copy in JS *******/
//  A shallow copy of an object or array copies only the first level of properties .

// let student1 = {
// name: 'rohan mishra',
// age: 22,
// address:{
//   city: 'delhi',
//   state: 'delhi',
// },
// contact:{
//   number: '3453234567'
// }

// }
// let copy = {...student1};

// copy.name = 'sohan mishra'

// console.log('copy: ',copy.name); // sohan mishra
// console.log("original",student1.name); // rohan mishra

// Example------------------------/
const user1 ={
  name: 'Sara',
  age: 15,
  Marks:{
    Maths: 20
  }
}
// create a shallow copy....
const user2 = {...user1};
console.log('copy',user2.name); // copy Sara
console.log('original', user1.name); // original Sara

user2.name = 'ruhi'
user2.Marks.Maths = 10
console.log(user2.name , user2.Marks.Maths); // name: ruhi | marks: 10
console.log(user1.name, user1.Marks.Maths); // name: Sara | marks: 10


/************ deep copy in JS *******/
// const user1 = {
//   name: "Shivam",
//   age: 22,
//   address: {
//       city: "Patna",
//       state: "Bihar"
//   }
// };

// // create a deep copy
// const user2 = {...user1};

// // Changing top-level property
// user2.name = 'rahul'

// // Changing nested property
// user2.city = "delhi"

// console.log("original", user1.name, user1.address.city); // original Shivam Patna
// console.log('copy', user2.name, user2.address.city); // copy rahul Patna

