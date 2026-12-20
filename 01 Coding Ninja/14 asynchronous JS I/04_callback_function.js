/********** callback function *********/
// A Callback Function is a function passed as an argument to another function. It can be executed later, depending on how the receiving function uses it.
// function message(){
//   console.log('your work has completed');
// }

// function sum(a, b, callback){
//   let result = a + b;
//   console.log(result);
//   setTimeout(()=> {
//    callback()
//   },2000)
// }

// sum(4, 6, message)

/********* callback hell ********/
// Callback Hell happens when multiple callbacks are nested inside each other, making code difficult to read and maintain.
setTimeout(() => {
  console.log("First Task");
  setTimeout(() => {
      console.log("Second Task");
      setTimeout(() => {
          console.log("Third Task");
      }, 1000);
  }, 1000);
}, 1000);