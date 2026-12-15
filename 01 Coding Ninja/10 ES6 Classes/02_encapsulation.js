/*********** encapsulation in JS **********/
// class BankAccount{
//   #balance = 0;
//   deposite(amount){
//     if(amount > 0){
//       this.#balance += amount
//     }
//   }
//   getBalance(){
//     return this.#balance;
//   }
// }

// const acc1 = new BankAccount();
// acc1.deposite(500);
// console.log(acc1.getBalance()); // 500
// // console.log(acc1.#balance); // SyntaxError


// Example----------------------/
class StudentDetails{
  // Private Property
  #studentID;

  constructor(name, cource, batch, id){
    this.name = name;
    this.cource = cource;
    this.batch = batch;
    this.#studentID = id
  }

  // Private Method
  #getId(id){
    return id
  }
  getDetails(){
    console.log(`
    Name: ${this.name}
    Cource: ${this.cource}
    Batch: ${this.batch}
    StudentID: ${this.#getId(this.#studentID)}
    `);
  }
}

let student1 = new StudentDetails('Rohan Mishra', 'BCA', '2021-24', 101)
student1.getDetails()       // Name: Rohan Mishra
                           // Cource: BCA
                          // Batch: 2021-24
                         // StudentID: 101

// console.log(student1.name); // Rohan Mishra
// // console.log(student1.#studentID); // SyntaxError