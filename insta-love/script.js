let box = document.querySelector("#container");
let love = document.querySelector("i");

box.addEventListener("dblclick", function () {
  love.style.transform = "translate(-50%, -50%) scale(1) rotate(0deg)";
  love.style.opacity = 1;
  setTimeout(function () {
    love.style.transform = "translate(-50%,-700%) scale(1) rotate(60deg)";
  }, 800);
  setTimeout(function () {
    love.style.opacity = 0;
  }, 1000);
  setTimeout(function () {
    love.style.transform = "translate(-50%,-50%) scale(0) rotate(-60deg)";
  }, 1100);
});
