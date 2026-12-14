/********** prototype in JS ***********/
// function Movie(title){
//  this.title = title
// }

// let movie1 = new Movie('The Avengers');
// movie1.year = 2012;
// console.log(movie1);
// console.log(movie1.__proto__);

// let movie2 = new Movie('Avatar');
// console.log(movie2);
// console.log(movie2.__proto__);
// console.log(movie2.__proto__.__proto__);

// Example-----------------------\
function userDetails(name, age, state) {
  this.name = name;
  this.age = age;
  this.state = state;
}

userDetails.prototype.print = function(){
  console.log(`Student name is ${this.name}`);
  console.log(`Student age is ${this.age}`)
  console.log(`Student state is ${this.state}`)
}

const user1 = new userDetails("Rohan", 23, "delhi");
const user2 = new userDetails("Sumit", 21, "bihar");

user1.print();
user2.print();

