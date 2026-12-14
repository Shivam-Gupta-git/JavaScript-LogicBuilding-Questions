/********* Constructor Function **********/
// const studentDetails1 = {
//   name: 'Rohan Sharma',
//   cource: 'BCA',
//   Batch: '2022-2025',
//   getdetails(){
//     console.log(`
//     Name: ${this.name}
//     Cource: ${this.cource}
//     Batch: ${this.Batch}
//     `);
//   }
// }
// studentDetails1.getdetails()

// Example --------
function StudentDetails(name, cource, batch){
    this.name = name
    this.cource = cource
    this.batch = batch

  this.getStudentDetails = function(){
   console.log(`
   Name: ${this.name}
   Cource: ${this.cource}
   Batch: ${this.batch}
   `);
  }
}

let student1 = new StudentDetails('Rohan Sharma', 'B-tech', '2022-2026');
let student2 = new StudentDetails("Mohit Gupta", 'BCA', '2022-2025');
let student3 = new StudentDetails("Shubham Raj", 'MCA', '2022-2024');

student1.getStudentDetails()
student2.getStudentDetails()
student3.getStudentDetails()

