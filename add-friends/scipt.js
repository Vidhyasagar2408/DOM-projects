let isstatus = document.querySelector("h5");
let btn = document.querySelector("button");
let flag = 0;

btn.addEventListener("click", function () {
  if (flag === 0) {
    isstatus.innerHTML = "Friend Added";
    isstatus.style.color = "green";
    btn.innerHTML = "Remove Friend";
    flag = 1;
  } else {
    isstatus.innerHTML = "Stranger";
    isstatus.style.color = "red";
    btn.innerHTML = "Add Friend";
    flag = 0;
  }
});