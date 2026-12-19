/********* call, apply and bind method *********/
// const car ={
//   name: 'car',
//   color: 'Black',
//   getDetails(brand, seats){
//     console.log(`
//     This is a ${this.color} ${this.name} of ${brand} Company.
//     It has ${seats} Seats.
//     `);
//   }
// }

// const bus = {
//   name: 'Bus',
//   color: 'Blue'
// }
// const bick ={
//   name:'Bick',
//   color: 'Black'
// }

// car.getDetails('Audi', 4); //  This is a Black car of Audi Company. It has 4 Seats.
                          

// car.getDetails.call(bus, 'Star', 30); // This is a Blue Bus of Star Company. It has 30 Seats.

// car.getDetails.apply(bick, ['BMW', 2]) // This is a Black Bick of BMW Company. It has 2 Seats.

// const veh1 = car.getDetails.bind(bus); // (bind is a reusable function)
// veh1('silver', 40)
// veh1('bronze', 35)

/************* Object Destructuring ***************/
// const obj = {
//   a: 1,
//   b: 2,
//   c: ['O', 'B', 'J'],
//   d: {value: 'Val'}
// };

// const {a, b, c, d} = obj
// // console.log(a);
// // console.log(b);
// // console.log(c);
// // console.log(d);

// const {a: a1} = obj;
// console.log(a1); // 1

