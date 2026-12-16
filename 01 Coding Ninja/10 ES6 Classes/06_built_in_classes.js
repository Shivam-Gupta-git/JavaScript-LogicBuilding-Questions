/************ built-in classes In JS ***********/
const today = new Date();
console.log(today);  // Date Wed Dec 16 2026 12:27:09 GMT+0530 (India Standard Time)

const birthDate = new Date('2002-02-28'); 
console.log(birthDate); // Date Wed Dec 16 2026 12:27:09 GMT+0530 (India Standard Time)

const someDate = new Date(1990, 7);
console.log(someDate); // Date Wed Aug 01 1990 00:00:00 GMT+0530 (India Standard Time)

console.log(birthDate.getDate()); // 28
console.log(birthDate.getFullYear()); // 2002

const birthStr = birthDate.toString();
console.log(birthStr.slice(0, 24));
