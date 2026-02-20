let arr = [
  {
    team: "CSK",
    primaryColor: "yellow",
    secondaryColor: "blue",
  },
  {
    team: "MI",
    primaryColor: "blue",
    secondaryColor: "gold",
  },
  {
    team: "RCB",
    primaryColor: "red",
    secondaryColor: "black",
  },
  {
    team: "KKR",
    primaryColor: "purple",
    secondaryColor: "gold",
  },
  {
    team: "SRH",
    primaryColor: "orange",
    secondaryColor: "black",
  },
  {
    team: "DC",
    primaryColor: "blue",
    secondaryColor: "red",
  },
  {
    team: "RR",
    primaryColor: "pink",
    secondaryColor: "silver",
  },
  {
    team: "PBKS",
    primaryColor: "red",
    secondaryColor: "black",
  },
];

let btn = document.querySelector("button");
let h1 = document.querySelector("h1");
let main = document.querySelector("main");

btn.addEventListener("click", function () {
    
  let winner = Math.floor(Math.random() * arr.length);

  h1.innerHTML = arr[winner].team;
  h1.style.backgroundColor = arr[winner].primaryColor;
  main.style.backgroundColor = arr[winner].secondaryColor;
});
