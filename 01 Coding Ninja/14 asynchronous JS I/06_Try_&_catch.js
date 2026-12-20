/****** Try/Catch in Async/Await ********/
// We use try...catch to handle errors in asynchronous code.

function greet(){
  return new Promise((resolve, reject)=> {
    reject('Something went wrong')
  })
}
async function displayData(){
try {
  const result = await getData();
  console.log(result);
} catch (error) {
  console.log(error);
}
}
displayData();