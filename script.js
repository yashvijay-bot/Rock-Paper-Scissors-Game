let choices = document.querySelectorAll(".choices");
let result = document.querySelector("#result");
let myScore = document.querySelector("#myScore");
let cScore = document.querySelector("#cScore");


let yourChoice;
let myWin = 0;
let cWin = 0;

// const choiceComputer = ()=>{
//     let options = ["rock", "paper", "scissors"];
//      //rock, paper, scissors;
//     const randomIdx= Math.floor(Math.random()*3);

// }

let gameFn=()=>{

  let options = ["rock", "paper", "scissors"];
     //rock, paper, scissors;
    const randomIdx= Math.floor(Math.random()*3);

    if(yourChoice === options[randomIdx]){
        result.innerText = "DRAW"
    }
    else if(yourChoice ==="rock" && randomIdx == 1){
        result.innerText = "Computer Wins!"
    }
    else if( yourChoice === "rock" && randomIdx == 2){
        result.innerText = "You Win!"
    } 
    else if(yourChoice === "scissors" && randomIdx ==1){
        result.innerText = "You Win!";
    }
    else if(yourChoice === "scissors" && randomIdx == 0){
        result.innerText = "Computer Wins!"
    }
    else if(yourChoice ==="paper" && randomIdx == 0){
        result.innerText = "You Win!";
    }
    else if(yourChoice ==="paper" && randomIdx == 2){
    result.innerText = "Computer Wins!"
    }
    

}


choices.forEach((userChoice)=>{
     userChoice.addEventListener("click",()=>{
        // console.log(userChoice.id);
        if(userChoice.id === "rock"){
            yourChoice = "rock"
        }
        else if(userChoice.id === "paper"){
            yourChoice = "paper"
        }
        else if(userChoice.id === "scissors"){
            yourChoice = "scissors";
        }
        console.log(yourChoice);
     })
})

result.addEventListener("click", ()=>{
    gameFn();
    if(result.innerText === "You Win!"){
        myWin++;
        myScore.innerText = `${myWin}`;
    }
    else if(result.innerText === "Computer Wins!"){
        cWin++;
        cScore.innerText =`${cWin}`
    }
})
