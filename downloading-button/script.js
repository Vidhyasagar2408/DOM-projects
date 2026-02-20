let h2 = document.querySelector("h2");
let inner = document.querySelector(".inner");
let btn = document.querySelector("button");
let grow = 0;

btn.addEventListener("click", () => {
  btn.style.pointerEvents = "none";
  let num = 30 + Math.floor(Math.random() * 50);
  console.log('Your file will be downloaded in',num/10,'seconds')
  let time = setInterval(() => {
    grow++;
    h2.innerHTML = grow + "%";
    inner.style.width = grow + "%";
  }, num);

  setTimeout(() => {
    clearInterval(time);
    btn.innerHTML = "downloaded";
    btn.style.opacity = 0.5;
  }, num * 100);
});
