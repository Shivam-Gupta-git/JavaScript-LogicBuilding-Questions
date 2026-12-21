// function getDetails(id) {
//   const request = fetch(`https://dummyjson.com/users/${id}`)
  
//   const response = request.then((response)=>{
//     return response.json();
//   })
//   response.then((user)=>{
//     console.log(user);
//   })
// }
// getDetails(0)

async function getDetails(id){
  try {
    const response = await fetch(`https://dummyjson.com/users/${id}`);
    const data = await response.json();
    console.log(data);

  } catch (error) {
    console.log('Error', error.message);
  }
}
getDetails(5)