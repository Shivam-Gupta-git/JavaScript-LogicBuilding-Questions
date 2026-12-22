// Check browser support
if ("serviceWorker" in navigator) {

  window.addEventListener("load", async () => {

      try {

          const registration = await navigator.serviceWorker.register("./sw.js");

          console.log("Service Worker Registered!", registration);

      } catch (error) {

          console.log("Service Worker Registration Failed:", error);

      }

  });

}


// Check internet connection
const status = document.getElementById("status");

function updateConnectionStatus() {

  if (navigator.onLine) {

      status.innerText = "You are Online 🟢";

  } else {

      status.innerText = "You are Offline 🔴";

  }

}

window.addEventListener("online", updateConnectionStatus);
window.addEventListener("offline", updateConnectionStatus);

updateConnectionStatus();