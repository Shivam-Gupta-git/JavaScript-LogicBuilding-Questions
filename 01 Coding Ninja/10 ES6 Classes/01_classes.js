/************ classes in JS ***********/
// class Car{
//   constructor(brand, color){
//     this.brand = brand;
//     this.color = color
//   }

//   getDetails(){
//     console.log(`
//     This Car is ${this.brand} of 
//     ${this.color} color
//     `);
//   }
// }
// const car1 = new Car("BMW", "Black");
// const car2 = new Car("Audi", "white");
// console.log(car1);
// console.log(car2);
// car1.getDetails();
// car2.getDetails();

/*********** Construction Function and Classes *************/
// class StudentDetails{
//   constructor(name, cource, batch){
//     this.name = name;
//     this.cource = cource;
//     this.batch = batch
//   }
//   getDetails(){
//     console.log(`
//     Name is ${this.name} 
//     Cource is ${this.cource}
//     Batch is ${this.batch}
//     `);
//   }
// }

// let student1 = new StudentDetails('Rohan Mishra', 'BCA', '2022-2025');
// let student2 = new StudentDetails('Raushan Sha', 'B-tech', '2022-2026');

// console.log(student1);
// console.log(student2);

// student1.getDetails();
// student2.getDetails();

// console.log(student1.hasOwnProperty('getDetails'));

/************** Constructor Function *********/
// function teacherDetails (name, contact){
//    this.name = name;
//    this.contact = contact;
// }

// teacherDetails.prototype.getDetails = function(){
//   console.log(`
//   Name: ${this.name}
//   Contact: ${this.contact}
//   `);
// }

// const teacher1 = new teacherDetails('Ramesh Singh', '8003421674');
// console.log(teacher1.hasOwnProperty('getDetails'));
