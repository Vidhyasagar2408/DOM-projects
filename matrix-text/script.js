let para = document.querySelector("p");
let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
let text = para.innerText;
let iteration = 0;

function randomText() {
  let str = text
    .split("")
    .map((char, idx) => {
      if (idx < iteration) {
        return char;
      }
      return characters.split("")[Math.floor(Math.random() * 52)];
    })
    .join("");
  para.innerText = str;
  iteration += 0.25;
}

setInterval(randomText, 30);
