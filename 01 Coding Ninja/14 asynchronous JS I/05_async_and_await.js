/****** Async/Await *********/
function getData() {
  return new Promise((resolve) => {
      setTimeout(() => {
          resolve("Data Received");
      }, 2000);
  });
}

async function displayData() {
  console.log("Fetching Data...");
  const result = await getData();
  console.log(result);
}
displayData();
