/** this keyword in JS */

// 1. Global context----------
console.log(this); // // browser: window | Node module: {} | strict/module: varies

// 2. Inside a normal function----------
// function show(){
//   console.log(this);
// }
// show()  // non-strict: window (global object)
//         // strict mode: undefined

// 3. Inside an object method (most common)---------------
// const user = {
//   name: 'Rahul',
//   greet(){
//     console.log(`Hi, ${this.name}`);
//   }
// }
// user.greet()  Hi, Rahul  (this = user)

// 4. Arrow functions (no own this)-----------------
// const user = {
//   name: "Rahul",
//   regular() { console.log(this.name); },
//   arrow: () => { console.log(this.name); }
// };
// user.regular();   // Rahul
// user.arrow();     // undefined (this is NOT user; it is the outer/global this)