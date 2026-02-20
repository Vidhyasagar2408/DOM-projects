let main = document.querySelector("main");
let button = document.querySelector("button");

let arr = [
  "ಕನ್ನಡವೇ ಸತ್ಯ, ಕನ್ನಡವೇ ನಿತ್ಯ",
  "ಎಂದೆಂದಿಗೂ ನೀ ಕನ್ನಡವಾಗಿರು",
  "ಕನ್ನಡ ನಮ್ಮ ನಿತ್ಯೋತ್ಸವವಾಗಬೇಕು",
  "ನುಡಿದರೆ ಮುತ್ತಿನ ಹಾರದಂತಿರಬೇಕು",
  "ಕನ್ನಡ ನಾಡಿನ ಹೃದಯ ಸ್ಪಂದನೆ ಕನ್ನಡವೇ",
  "ಕನ್ನಡದ ಪ್ರೀತಿ ನಮ್ಮ ಜೀವದ ಶಕ್ತಿ",
  "ಕನ್ನಡವೇ ನಮ್ಮ ಹೆಮ್ಮೆ",
  "ನಮ್ಮ ಕನ್ನಡ ನಾಡು",
  "ಕನ್ನಡದ ಬೆಳಕು ಎಲ್ಲೆಡೆ ಹರಡಲಿ",
  "ಕನ್ನಡದ ಹಕ್ಕಿ ಹಾರಲಿ ಎತ್ತರಕ್ಕೆ",
];

button.addEventListener("click", function () {
  let h1 = document.createElement("h1");
  let x = Math.random() * 80;
  let y = Math.random() * 80;
  let rot = Math.random() * 360;
  let scl = Math.random() * 2;
  let a = Math.floor(Math.random() * arr.length);

  h1.innerHTML = arr[a];
  h1.style.position = "absolute";
  h1.style.left = x + "%";
  h1.style.top = y + "%";
  h1.style.rotate = rot + "deg";
  h1.style.scale = scl;

  main.appendChild(h1);
});
