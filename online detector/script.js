// let status = document.getElementById("status");

// function detector() {
//   status.textContent = navigator.onLine ? "online 🟢" : "offline 🔴"
// }

// detector();

// addEventListener("online",detector);
// addEventListener("offline",detector);

// let status = document.getElementById("status");

// function detector() {

//   if (navigator.onLine) {
//     status.textContent = "online 🟢";
//     status.style.color = "green";
//   } 
  
//   else {
//     status.textContent = "offline 🔴";
//     status.style.color = "red";
//   }

// }

// detector();

// window.addEventListener("online", detector);
// window.addEventListener("offline", detector);


let status_check = document.getElementById("status");
let container = document.getElementsByClassName("container");
status_check.style.width = "160px"
status_check.style.borderRadius = "16px"

function detector() {
  if(navigator.onLine){
    status_check.textContent = "online 🟢";
    status_check.style.color = "green";
    status_check.style.border = "2px solid green";
  }

  else {
    status_check.textContent = "offline 🔴";
    status_check.style.color = "red";
    status_check.style.border = "2px solid red";
  }
}

detector();

window.addEventListener("online", detector);
window.addEventListener("offline", detector);
