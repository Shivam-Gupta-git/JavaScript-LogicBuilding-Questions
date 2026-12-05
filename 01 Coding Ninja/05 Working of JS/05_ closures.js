/**----------- Concept of clouser ------------*/
// let a = 'global'

// function outer(){
//   let b = 'outer function'

//   function inner(){
//     let c = 'inner function'
//     return `${a} => ${b} => ${c}`;
//   }
//   const show = inner();
//   console.log(show); // global => outer function => inner function
// }
// outer();

// Question ------------
// function cart(){
//   let items = 0;
//   return{
//     addItems: function(){
//       items++
//     },
//     getItems: function(){
//       return items;
//     }
//   }
// }
// const clouser = cart();
// clouser.addItems();
// clouser.addItems();
// clouser.addItems();

// console.log(clouser.getItems());

// question------------------------
var a = 1;
function b(){
  return;
  function a(){

  }
}
b();
console.log(b); // 1