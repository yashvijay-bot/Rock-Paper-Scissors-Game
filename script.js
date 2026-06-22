let choices = document.querySelectorAll(".choices");
let resultBtn = document.querySelector("#result");
let myScore = document.querySelector("#myScore");
let cScore = document.querySelector("#cScore");
let rock = document.querySelector("r");
let paper = document.querySelector("p");
let scissors = document.querySelector("s");

let yourChoice;
let myWin = 0;
let cWin = 0;

let winFn=()=>{

}


choices.forEach((choice)=>{
     choice.addEventListener("click",()=>{
        console.log(choice.innerText);
        if(choice.innerText === "ROCK"){
            yourChoice = "rock"
        }
        else if(choice.innerText === "PAPER"){
            yourChoice = "paper"
        }
        else if(choice.innerText === "SCISSORS"){
            yourChoice = "scissors";
        }
        console.log(yourChoice);
     })
})

resultBtn.addEventListener("click", ()=>{
    
    winFn()
})
