/*********** Inheritance in classes ***********/
// Inheritance means one class can use the properties and methods of another class without writing the same code again.

// class Animal{
//   constructor(name){
//     this.name = name;
//   }
//   eat(){
//     console.log(`
//     ${this.name} is eating
//     `);
//   }
// }

// class Dog extends Animal{
//   bark(){
//     console.log(`
//     ${this.name} say Woof!
//     `);
//   }
// }

// const dog1 = new Dog('Tommy');
// dog1.eat();
// dog1.bark();

/**----------- Basic Example Without Inheritance------------------*/
// class Person{
//   constructor(name, age){
//     this.name = name;
//     this.age = age;
//   }
//   speak(){
//     console.log(`
//     My name is ${this.name} and I am ${this.age} years old
//     `);
//   }
// }

// class Student{
//   constructor(name, age, major){
//     this.name = name;
//     this.age = age;
//     this.major = major;
//   }
//   study(){
//     console.log(`
//     I am studing ${this.major}.
//     `);
//   }
// }

// const Person1 = new Person("John", 20)
// const student1 = new Student("John", 20, "Computer Science");

// Person1.speak();
// student1.study();

/**-----------  Implementing Inheritance Using extends --------------*/
// class Person {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   speak() {
//     console.log(`My name is ${this.name} and I am ${this.age} years old.`);
//   }
// }

// class Student extends Person {
//   constructor(name, age, major) {
//     super(name, age);
//     this.major = major;
//   }

//   study() {
//     console.log(`I am studying ${this.major}.`);
//   }
// }

// const student1 = new Student("John", 20, "Computer Science");

// student1.speak();
// student1.study();


