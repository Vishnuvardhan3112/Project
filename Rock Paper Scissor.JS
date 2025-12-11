// let userscore=0;
// let compscore=0;

// const choices=document.querySelectorAll(".choice");
// choices.forEach((choice)=>{
//     console.log(choice);
//     choice.addEventListener("click",() =>{
//         console.log("choice was clicked");
//     })
// })

// let userscore=0;
// let compscore=0;

// const choices=document.querySelectorAll(".choice");
// choices.forEach((choice)=>{
//         choice.addEventListener("click",() =>{
//         console.log("choice was clicked");
//     })
// })

// let userscore=0;
// let compscore=0;

// const choices=document.querySelectorAll(".choice");
// choices.forEach((choice)=>{
//         choice.addEventListener("click",() =>{
//         const choiceId=choice.getAttribute("id")    
//         console.log("choice was clicked",choiceId);
//     })
// })

// let userscore=0;
// let compscore=0;

// const choices=document.querySelectorAll(".choice");
// choices.forEach((choice)=>{
//         choice.addEventListener("click",() =>{
//         const userchoice=choice.getAttribute("id")    
//         console.log("choice was clicked",userchoice);
//     })
// })


// let userscore=0;
// let compscore=0;

// const choices=document.querySelectorAll(".choice");

// const genCompChoice=()=>{
//     const options=["rock","paper","scissors"]
//     // rock paper scissor--from these 3 computer randomly will generate 1 
//     // to generate randomly we can store our choices inside the array (const)
//     //the reason to store inside array is in java script there is no straight forward method
//     // to get a string but there are many strings to get a random string
//     //in java script there a frequently used function which is random function
//     // we have a class by name math which have method by name random, this random will generate some random value b/w 0 and 1
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx]; //this will return to playGame
// }

// const playGame=(userchoice)=>{
// console.log("user choice=", userchoice)
// //here we already generated user choice now we need to generate computer choice
// }

// choices.forEach((choice)=>{
//         choice.addEventListener("click",() =>{
//         const userchoice=choice.getAttribute("id")    
//         playGame(userchoice);
//     })
// })


// let userscore=0;
// let compscore=0;

// const choices=document.querySelectorAll(".choice");

// const genCompChoice=()=>{
//     const options=["rock","paper","scissors"]
//     // rock paper scissor--from these 3 computer randomly will generate 1 
//     // to generate randomly we can store our choices inside the array (const)
//     //the reason to store inside array is in java script there is no straight forward method
//     // to get a string but there are many strings to get a random string
//     //in java script there a frequently used function which is random function
//     // we have a class by name math which have method by name random, this random will generate some random value b/w 0 and 1
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx]; //this will return to playGame
// }

// const playGame=(userchoice)=>{
// console.log("user choice=", userchoice)
// const compChoice=genCompChoice();
// console.log("comp choice=", compChoice);
// //here we already generated user choice now we need to generate computer choice
// }

// choices.forEach((choice)=>{
//         choice.addEventListener("click",() =>{
//         const userchoice=choice.getAttribute("id")    
//         playGame(userchoice);
//     })
// })

// let userscore=0;
// let compscore=0;

// const choices=document.querySelectorAll(".choice");

// const genCompChoice=()=>{
//     const options=["rock","paper","scissors"]
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx]; //this will return to playGame
// }

// const drawGame=()=>{
//     console.log("game was draw");
// }

// const playGame=(userchoice)=>{
// console.log("user choice=", userchoice)
// const compChoice=genCompChoice();
// console.log("comp choice=", compChoice);
// //here we already generated user choice now we need to generate computer choice

// if (userchoice===compChoice){
//     //Draw Game
//     drawGame();
// }
// }

// choices.forEach((choice)=>{
//         choice.addEventListener("click",() =>{
//         const userchoice=choice.getAttribute("id")    
//         playGame(userchoice);
//     })
// })


// let userscore=0;
// let compscore=0;

// const choices=document.querySelectorAll(".choice");

// const genCompChoice=()=>{
//     const options=["rock","paper","scissors"]
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx]; //this will return to playGame
// }

// const drawGame=()=>{
//     console.log("game was draw");
// }

// const playGame=(userchoice)=>{
// console.log("user choice=", userchoice)
// const compChoice=genCompChoice();
// console.log("comp choice=", compChoice);
// //here we already generated user choice now we need to generate computer choice

// if (userchoice===compChoice){
//     //Draw Game
//     drawGame();
// } else{
// let userWin=true;
// if(userWin==="rock"){
//     //paper, scissors
//     userWin=compChoice==="paper" ? false
// }
// }
// }

// choices.forEach((choice)=>{
//         choice.addEventListener("click",() =>{
//         const userchoice=choice.getAttribute("id")    
//         playGame(userchoice);
//     })
// })


// let userscore=0;
// let compscore=0;

// const choices=document.querySelectorAll(".choice");

// const genCompChoice=()=>{
//     const options=["rock","paper","scissors"]
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx]; //this will return to playGame
// }

// const drawGame=()=>{
//     console.log("game was draw");
// }

// const playGame=(userchoice)=>{
// console.log("user choice=", userchoice)
// const compChoice=genCompChoice();
// console.log("comp choice=", compChoice);
// //here we already generated user choice now we need to generate computer choice

// if (userchoice===compChoice){
//     //Draw Game
//     drawGame();
// } else{
// let userWin=true;
// if(userWin==="rock"){
//     //paper, scissor
//     userWin=compChoice==="scissors" ? false:true;
// }else if(userchoice==="paper"){
//     //rock, scissors
//     compChoice==="scissors"?false:true;
// }
// }
// }

// choices.forEach((choice)=>{
//         choice.addEventListener("click",() =>{
//         const userchoice=choice.getAttribute("id")    
//         playGame(userchoice);
//     })
// })

// let userscore=0;
// let compscore=0;

// const choices=document.querySelectorAll(".choice");

// const genCompChoice=()=>{
//     const options=["rock","paper","scissors"]
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx]; //this will return to playGame
// }

// const drawGame=()=>{
//     console.log("game was draw");
// }

// const playGame=(userchoice)=>{
// console.log("user choice=", userchoice)
// const compChoice=genCompChoice();
// console.log("comp choice=", compChoice);
// //here we already generated user choice now we need to generate computer choice

// if (userchoice===compChoice){
//     //Draw Game
//     drawGame();
// } else{
// let userWin=true;
// if(userWin==="rock"){
//     //paper, scissor
//     userWin=compChoice==="scissors" ? false:true;
// }else if(userchoice==="paper"){
//     //rock, scissors
//     compChoice==="scissors"?false:true;
// }else {
//     //rock,paper
//     userchoice=compChoice==="rock"?false:true;
// }
// }
// }

// choices.forEach((choice)=>{
//         choice.addEventListener("click",() =>{
//         const userchoice=choice.getAttribute("id")    
//         playGame(userchoice);
//     })
// })

// let userscore=0;
// let compscore=0;

// const choices=document.querySelectorAll(".choice");

// const genCompChoice=()=>{
//     const options=["rock","paper","scissors"]
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx]; //this will return to playGame
// }

// const drawGame=()=>{
//     console.log("game was draw");
// }

// const showWinner=(userWin)=>{
// if (userWin){
//     console.log("you win!");
// }else{
//     console.log("you lose");
// }
// }

// const playGame=(userchoice)=>{
// console.log("user choice=", userchoice)
// const compChoice=genCompChoice();
// console.log("comp choice=", compChoice);
// //here we already generated user choice now we need to generate computer choice

// if (userchoice===compChoice){
//     //Draw Game
//     drawGame();
// } else{
// let userWin=true;
// if(userWin==="rock"){
//     //paper, scissor
//     userWin=compChoice==="paper" ? false:true;
// }else if(userchoice==="paper"){
//     //rock, scissors
//     userWin=compChoice==="scissors"?false:true;
// }else {
//     //rock,paper
//     userWin=compChoice==="rock"?false:true;
// }
// showWinner(userWin);
// }
// }

// choices.forEach((choice)=>{
//         choice.addEventListener("click",() =>{
//         const userchoice=choice.getAttribute("id")    
//         playGame(userchoice);
//     })
// })


// let userscore=0;
// let compscore=0;

// const choices=document.querySelectorAll(".choice");
// const msg=document.querySelector("#msg");

// const genCompChoice=()=>{
//     const options=["rock","paper","scissors"]
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx]; //this will return to playGame
// }

// const drawGame=()=>{
//     console.log("game was draw");
// }

// const showWinner=(userWin)=>{
// if (userWin){
//     console.log("you win!");
// }else{
//     console.log("you lose");
// }
// }

// const playGame=(userchoice)=>{
// console.log("user choice=", userchoice)
// const compChoice=genCompChoice();
// console.log("comp choice=", compChoice);
// //here we already generated user choice now we need to generate computer choice

// if (userchoice===compChoice){
//     //Draw Game
//     drawGame();
// } else{
// let userWin=true;
// if(userWin==="rock"){
//     //paper, scissor
//     userWin=compChoice==="paper" ? false:true;
// }else if(userchoice==="paper"){
//     //rock, scissors
//     userWin=compChoice==="scissors"?false:true;
// }else {
//     //rock,paper
//     userWin=compChoice==="rock"?false:true;
// }
// showWinner(userWin);
// }
// }

// choices.forEach((choice)=>{
//         choice.addEventListener("click",() =>{
//         const userchoice=choice.getAttribute("id")    
//         playGame(userchoice);
//     })
// })

// let userscore=0;
// let compscore=0;

// const choices=document.querySelectorAll(".choice");
// const msg=document.querySelector("#msg");

// const genCompChoice=()=>{
//     const options=["rock","paper","scissors"]
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx]; //this will return to playGame
// }

// const drawGame=()=>{
//     console.log("game was draw");
//     msg.innerText="game was draw. play again";
// }

// const showWinner=(userWin)=>{
// if (userWin){
//     console.log("you win!");
//     msg.innerText="you win!"
// }else{
//     console.log("you lose");
//     msg.innerText="you lose!"
// }
// }

// const playGame=(userchoice)=>{
// console.log("user choice=", userchoice)
// const compChoice=genCompChoice();
// console.log("comp choice=", compChoice);
// //here we already generated user choice now we need to generate computer choice

// if (userchoice===compChoice){
//     //Draw Game
//     drawGame();
// } else{
// let userWin=true;
// if(userchoice==="rock"){
//     //paper, scissor
//     userWin=compChoice==="paper" ? false:true;
// }else if(userchoice==="paper"){
//     //rock, scissors
//     userWin=compChoice==="scissors"?false:true;
// }else {
//     //rock,paper
//     userWin=compChoice==="rock"?false:true;
// }
// showWinner(userWin);
// }
// }

// choices.forEach((choice)=>{
//         choice.addEventListener("click",() =>{
//         const userchoice=choice.getAttribute("id")    
//         playGame(userchoice);
//     })
// })

// 


// let userscore=0;
// let compscore=0;

// const choices=document.querySelectorAll(".choice");
// const msg=document.querySelector("#msg");

// const genCompChoice=()=>{
//     const options=["rock","paper","scissors"]
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx]; //this will return to playGame
// }

// const drawGame=()=>{
//     console.log("game was draw");
//     msg.innerText="game was draw. play again";
//     msg.style.backgroundColor="#081b31";
// }

// const showWinner=(userWin, userChoice, compChoice)=>{
// if (userWin){
//     console.log("you win!");
//     msg.innerText= `you win! your ${userChoice} beats ${compChoice}`;
//     msg.style.backgroundColor="green";
// }else{
//     console.log("you lose");
//     msg.innerText=`you lose! ${compChoice} beats your ${userChoice}`;
//     msg.style.backgroundColor="red";
// }
// }

// const playGame=(userchoice)=>{
// console.log("user choice=", userchoice)
// const compChoice=genCompChoice();
// console.log("comp choice=", compChoice);
// //here we already generated user choice now we need to generate computer choice

// if (userchoice===compChoice){
//     //Draw Game
//     drawGame();
// } else{
//     let userWin = true;
//     if (userchoice === "rock") {
//       //scissors, paper
//       userWin = compChoice === "paper" ? false : true;
//     } else if (userchoice === "paper") {
//       //rock, scissors
//       userWin = compChoice === "scissors" ? false : true;
//     } else {
//       //rock, paper
//       userWin = compChoice === "rock" ? false : true;
// }
// showWinner(userWin,userchoice,compChoice);
// }
// }

// choices.forEach((choice)=>{
//         choice.addEventListener("click",() =>{
//         const userchoice=choice.getAttribute("id")    
//         playGame(userchoice);
//     })
// })

// let userscore=0;
// let compscore=0;

// const choices=document.querySelectorAll(".choice");
// const msg=document.querySelector("#msg");

// const userscorePara=document.querySelector("#user-score");
// const compscorePara=document.querySelector("#comp-score");

// const genCompChoice=()=>{
//     const options=["rock","paper","scissors"]
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx]; //this will return to playGame
// }

// const drawGame=()=>{
//     console.log("game was draw");
//     msg.innerText="game was draw. play again";
//     msg.style.backgroundColor="#081b31";
// }

// const showWinner=(userWin, userChoice, compChoice)=>{
// if (userWin){
//     userscore++;
//     userscorePara.innerText=userscore;
//     msg.innerText= `you win! your ${userChoice} beats ${compChoice}`;
//     msg.style.backgroundColor="green";
// }else{
//     compscore++;
//     compscorePara.innerText=compscore;
//     msg.innerText=`you lose! ${compChoice} beats your ${userChoice}`;
//     msg.style.backgroundColor="red";
// }
// }

// const playGame=(userchoice)=>{
// console.log("user choice=", userchoice)
// const compChoice=genCompChoice();
// console.log("comp choice=", compChoice);
// //here we already generated user choice now we need to generate computer choice

// if (userchoice===compChoice){
//     //Draw Game
//     drawGame();
// } else{
//     let userWin = true;
//     if (userchoice === "rock") {
//       //scissors, paper
//       userWin = compChoice === "paper" ? false : true;
//     } else if (userchoice === "paper") {
//       //rock, scissors
//       userWin = compChoice === "scissors" ? false : true;
//     } else {
//       //rock, paper
//       userWin = compChoice === "rock" ? false : true;
// }
// showWinner(userWin,userchoice,compChoice);
// }
// }

// choices.forEach((choice)=>{
//         choice.addEventListener("click",() =>{
//         const userchoice=choice.getAttribute("id")    
//         playGame(userchoice);
//     })
// })


// let userScore = 0;
// let compScore = 0;

// const choices = document.querySelectorAll(".choice");
// const msg = document.querySelector("#msg");

// const userScorePara = document.querySelector("#user-score");
// const compScorePara = document.querySelector("#comp-score");

// const genCompChoice = () => {
//   const options = ["rock", "paper", "scissors"];
//   const randIdx = Math.floor(Math.random() * 3);
//   return options[randIdx];
// };

// const drawGame = () => {
//   msg.innerText = "Game was Draw. Play again.";
//   msg.style.backgroundColor = "#081b31";
// };

// const showWinner = (userWin, userChoice, compChoice) => {
//   if (userWin) {
//     userScore++;
//     userScorePara.innerText = userScore;
//     msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
//     msg.style.backgroundColor = "green";
//   } else {
//     compScore++;
//     compScorePara.innerText = compScore;
//     msg.innerText = `You lost. ${compChoice} beats your ${userChoice}`;
//     msg.style.backgroundColor = "red";
//   }
// };

// const playGame = (userChoice) => {
//   //Generate computer choice
//   const compChoice = genCompChoice();

//   if (userChoice === compChoice) {
//     //Draw Game
//     drawGame();
//   } else {
//     let userWin = true;
//     if (userChoice === "rock") {
//       //scissors, paper
//       userWin = compChoice === "paper" ? false : true;
//     } else if (userChoice === "paper") {
//       //rock, scissors
//       userWin = compChoice === "scissors" ? false : true;
//     } else {
//       //rock, paper
//       userWin = compChoice === "rock" ? false : true;
//     }
//     showWinner(userWin, userChoice, compChoice);
//   }
// };

// choices.forEach((choice) => {
//   choice.addEventListener("click", () => {
//     const userChoice = choice.getAttribute("id");
//     playGame(userChoice);
//   });
// });

// let userscore=0;
// let compscore=0;


// let userscore=0;
// let compscore=0;
// const Choices=document.querySelectorAll(".choice");

// let userscore=0;
// let compscore=0;
// const Choices=document.querySelectorAll(".choice");
// Choices.forEach((choice)=>{
//     console.log(choice);
//     choice.addEventListener("click",()=>{
//         console.log("choice was clicked")
//     })
// })

// let userscore=0;
// let compscore=0;
// const choices=document.querySelectorAll(".choice");
//     choices.forEach((choice)=>{
//     choice.addEventListener("click",()=>{
//         const choiceId=choice.getAttribute("id")
//         console.log("choice was clicked",choiceId)
//     })
// })

// let userscore=0;
// let compscore=0;
// const Choices=document.querySelectorAll(".choice");
// Choices.forEach((choice)=>{
//     choice.addEventListener("click",()=>{
//         const choiceId=choice.getAttribute("id");
//         console.log("choice was clicked",choiceId);
//     })
// })

// let userscore=0;
// let compscore=0;
// const Choices=document.querySelectorAll(".choice");
// Choices.forEach((choice)=>{
//     choice.addEventListener("click",()=>{
//         const userchoice=choice.getAttribute("id");
//         console.log("choice was clicked", userchoice);
//     })
// })

// let userscore=0;
// let compscore=0;
// const Choices=document.querySelectorAll(".choice");
// const genCompChoice=()=>{
//     const options=['Rock','Paper','Scissors'];
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx];
// }
// const playGame=(userchoice)=>{
//     console.log("user choice=",userchoice);
// }
// Choices.forEach((choice)=>{
//     choice.addEventListener("click",()=>{
//         const choiceId=choice.getAttribute("id");
//         console.log("choicce was clicked",choiceId);
//         playGame(userchoice);
//     })
// })

// let userscore=0;
// let compscore=0;
// const Choices=document.querySelectorAll(".choice");
// const genCompChoice=()=>{
//     const options=['Rock','Paper','Scissors'];
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx];
// }
// const playGame=(userchoice)=>{
//     console.log("user choice=",userchoice);
// const compChoice=genCompChoice();
// console.log("comp choice=",compChoice);    
// }
// Choices.forEach((choice)=>{
//     choice.addEventListener("click",()=>{
//         const userchoice=choice.getAttribute("id");
//         playGame(userchoice);
//     })
// })

// let userscore=0;
// let compscore=0;
// const Choices=document.querySelectorAll(".choice");
// const genCompChoice=()=>{
// const options=['Rock','Paper','Scissor'];
// const randIdx=Math.floor(Math.random()*3);
// return options[randIdx];
//  }
// const drawGame=()=>{
//     console.log("Your game is draw");
// } 
// const playGame=(userchoice)=>{
//     console.log("user choice=",userchoice);
//     const compChoice=genCompChoice();
//     console.log("comp choice=",compChoice)
//     if (userchoice===compChoice){
//         drawGame();
//     }
// }
// Choices.forEach((choice)=>{
//     choice.addEventListener("click",()=>{
//     userchoice=choice.getAttribute("id");
//         playGame(userchoice);
//     })
// })

// let userscore=0;
// let compscore=0;
// const choices=document.querySelectorAll(".choice");
// const genCompChoice=()=>{
//     const options=['Rock','Paper','Scissors'];
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx];
// }
// const drawGame=()=>{
//     console.log("Your game is draw");
// }
// const playGame=(userchoice)=>{
//     console.log("user choice=",userchoice);
//     const compChoice=genCompChoice();
//     console.log("comp choice=",compChoice);
//     if(userchoice===compChoice){
//         drawGame();
//     }else{
//         let userWin=true;
//         if(userchoice==="rock"){
//             userWin=compChoice="paper" ? false
//         }
//     }
// }
// choices.forEach((choice)=>{
//     choice.addEventListener("click",()=>{
//         userchoice=choice.getAttribute("id");
//         playGame(userchoice);
//     })
// })

// let userscore=0;
// let compscore=0;
// const Choices=document.querySelectorAll(".choice");
// const genCompChoice=()=>{
// const options=['Rock','Paper','Scissors'];
// const randIdx=Math.floor(Math.random()*3);
// return options[randIdx];
// }
// const drawGame=()=>{
//     console.log("Your game is draw");
// }
// const playGame=(userchoice)=>{
//     console.log("user choice=",userchoice);
//     const compChoice=genCompChoice();
//     console.log("comp choice=",compChoice);
//     if (userchoice===compChoice){
//         drawGame();
//     }else{
//         let userWin=true;
//         if(userchoice="rock"){
//             let userWin=compChoice="scissors"? false:true;
//         }else if{
//             userchoice="scissors"?false:true;
//         }
//     }
// }
// Choices.forEach((choice)=>{
//     choice.addEventListener("click",()=>{
//         userchoice=choice.getAttribute("id");
//         playGame(userchoice);
//     })
// })

// let userscore=0;
// let compscore=0;
// const Choices=document.querySelectorAll(".choice");
// const genCompChoice=()=>{
//     const options=['Rock','Paper','Scissors'];
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx];
// }
// const drawGame=()=>{
//     console.log("Your game is draw");
// }
// const playGame=(userchoice)=>{
//     console.log("user choice=", userchoice);
//     const compChoice=genCompChoice();
//     console.log("comp choice=", compChoice);
//     if(userchoice===compChoice){
//         drawGame();
//     }else{
//         let userWin=true;
//         if(userchoice==="Rock"){
//             let userWin=compChoice="Paper"? false:true;
//         }else if(userchoice==="Paper"){
//             userWin=compChoice="Sciccor"?false:true;
//         }else{
//             userchoice=compChoice==="Rock"?false:true;
//         }
//     }
// }
// Choices.forEach((choice)=>{
//     choice.addEventListener("click",()=>{
//         userchoice=choice.getAttribute("id");
//         playGame(userchoice);
//     })    
// })

// let userscore=0;
// let compscore=0;
// const Choices=document.querySelectorAll(".choice");
// const genCompChoice=()=>{
//     const options=['Rock','Paper','Scissor'];
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx];
// }
// const drawGame=()=>{
//     console.log("Your game is draw");
// }
// const showWinner=(userWin)=>{
//     if(userWin){
//         console.log("You win");
//     }else{
//         console.log("You lose");
//     }
// }
// const playyourmove=(userchoice)=>{
//     console.log("user choice=",userchoice);
//     const compChoice=genCompChoice();
//     console.log("comp choice=", compChoice);
//     if(userchoice===compChoice){
//         drawGame();
//     }else{
//         let userWin=true;
//         if(userchoice==="Rock"){
//              userWin=compChoice==="Scissor" ?false:true;
//         }else if(userchoice==="Paper"){
//              userWin=compChoice==="Scissor" ?false:true;
//         }else{
//             userchoice=compChoice==="Rock" ?false:true;
//         }
//         showWinner(userWin);
//     }
// }
// Choices.forEach((choice)=>{
//     choice.addEventListener("click",()=>{
//         const userchoice=choice.getAttribute("id");
//         playyourmove(userchoice);
//     })
// })

// let userscore=0;
// let compscore=0;

// const choices=document.querySelectorAll(".choice");

// const genCompChoice=()=>{
//     const options=["rock","paper","scissors"]
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx]; //this will return to playGame
// }

// const drawGame=()=>{
//     console.log("game was draw");
// }

// const showWinner=(userWin)=>{
// if (userWin){
//     console.log("you win!");
// }else{
//     console.log("you lose");
// }
// }

// const playyourmove=(userchoice)=>{
// console.log("user choice=", userchoice)
// const compChoice=genCompChoice();
// console.log("comp choice=", compChoice);
// //here we already generated user choice now we need to generate computer choice

// if (userchoice===compChoice){
//     //Draw Game
//     drawGame();
// } else{
// let userWin=true;
// if(userchoice==="rock"){
//     //paper, scissor
//     userWin=compChoice==="scissors" ? false:true;
// }else if(userchoice==="paper"){
//     //rock, scissors
//     userWin=compChoice==="scissors"?false:true;
// }else {
//     //rock,paper
//     userWin=compChoice==="rock"?false:true;
// }
// showWinner(userWin);
// }
// }

// choices.forEach((choice)=>{
//         choice.addEventListener("click",() =>{
//         const userchoice=choice.getAttribute("id")    
//         playyourmove(userchoice);
//     })
// })

// let userscore=0;
// let compscore=0;
// const Choices=document.querySelectorAll(".choice");
// const msg=document.querySelector("#msg");
// const genCompChoice=()=>{
//     const options=['Rock','Paper','Scissors'];
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx];
// }
// const drawGame=()=>{
//     console.log("game was draw");
// }
// const showWinner=(userwin)=>{
//     if (userwin){
//         console.log("You win");
//     }else{
//         console.log("You lose");
//     }
// }
// const playGame=(userchoice)=>{
//     console.log("user choice=", userchoice);
// const compChoice=genCompChoice();
//     console.log("comp choice=", compChoice);
//     if(userchoice===compChoice){
//         drawGame();
//     }else{
//         let userwin=true;
//         if (userchoice==="Rock"){
//             userwin=compChoice==="Paper"?false:true
//         }else if(userchoice==="Paper"){
//             userwin=compChoice==="Scissor"?false:true;
//         }else {
//             userwin=compChoice==="Rock"?false:true;
//         }
//         showWinner(userwin);
//     }    
// }
// Choices.forEach=((choice)=>{
//     choice.addEventListener("click",()=>{
//         const userchoice=choice.getAttribute("id");
//         playGame(userchoice);
//     })
// })

// let userscore=0;
// let compscore=0;
// const Choices=document.querySelectorAll(".choice");
// const msg=document.querySelector("#msg");

// const genCompChoice=()=>{
//     const options=['Rock','Paper','Scissors'];
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx];
// }
// const drawGame=()=>{
//     console.log("your game is draw");
//     msg.innerText="game was draw. play again"
// }
// const showWinner=(userwin)=>{
// if(userwin){
//     console.log("you win");
//     msg.innerText="You win";

// }else{
//     console.log("You lose");
//     msg.innerText="You lose";
// }
// }
// const playGame=(userchoice)=>{
//     console.log("user choice=",userchoice);
//     const compChoice=genCompChoice();
//     console.log("comp choice=", compChoice)
//     if (userchoice===compChoice){
//         drawGame();
//     }else{
//         let userwin=true;
//         if(userchoice==="Rock"){
//             userwin=compChoice==="paper"?false:true;
//         }else if(userchoice==="Paper"){
//             userwin=compChoice==="Scissors"?false:true;
//         }else{
//             userwin=compChoice==="Rock"?false:true;
//         }
//         showWinner(userwin);
//     }
// }

// Choices.forEach((choice)=>{
//     choice.addEventListener("click",()=>{
//     const userchoice=choice.getAttribute("id");
//         playGame(userchoice);
//     })
// })

// let userscore=0;
// let compscore=0;

// const choices=document.querySelectorAll(".choice");
// const msg=document.querySelector("#msg");

// const genCompChoice=()=>{
//     const options=["rock","paper","scissors"]
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx]; //this will return to playGame
// }

// const drawGame=()=>{
//     console.log("game was draw");
//     msg.innerText="game was draw. play again";
// }

// const showWinner=(userWin)=>{
// if (userWin){
//     console.log("you win!");
//     msg.innerText="you win!"
// }else{
//     console.log("you lose");
//     msg.innerText="you lose!"
// }
// }

// const playGame=(userchoice)=>{
// console.log("user choice=", userchoice)
// const compChoice=genCompChoice();
// console.log("comp choice=", compChoice);
// //here we already generated user choice now we need to generate computer choice

// if (userchoice===compChoice){
//     //Draw Game
//     drawGame();
// } else{
// let userWin=true;
// if(userchoice==="rock"){
//     //paper, scissor
//     userWin=compChoice==="paper" ? false:true;
// }else if(userchoice==="paper"){
//     //rock, scissors
//     userWin=compChoice==="scissors"?false:true;
// }else {
//     //rock,paper
//     userWin=compChoice==="rock"?false:true;
// }
// showWinner(userWin);
// }
// }

// choices.forEach((choice)=>{
//         choice.addEventListener("click",() =>{
//         const userchoice=choice.getAttribute("id")    
//         playGame(userchoice);
//     })
// })

// let userscore=0;
// let compscore=0;
// const Choices=document.querySelectorAll(".choice");
// const msg=document.querySelector("#msg");

// const  genCompChoice=()=>{
//     const options=['Rock','Paper','Scissor'];
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx];
// }

// const drawGame=()=>{
//     console.log("Your game is draw");
//     msg.innerText="Game was draw. play again"
//     msg.style.backgroundColor="#081b31";
// }
// const showWinner=(userwin)=>{
//     if(userwin){
//         console.log("You win");
//         msg.innerText="You win";
//         msg.style.backgroundColor="Green";
//     }else{
//         console.log("You lose");
//         msg.innerText="You lose";
//         msg.style.backgroundColor="Red"
//     }
// }
// const playGame=(userchoice)=>{
//     console.log("user choice=", userchoice);
//     const compChoice=genCompChoice();
//     console.log("comp choice=",compChoice);
//     if(userchoice===compChoice){
//         drawGame();
//     }else{
//         let userwin=true;
//         if(userchoice==="Rock"){
//             userwin=compChoice==="Paper"?false:true;
//         }else if (userchoice==="Paper"){
//             userwin=compChoice==="Scissor"?false:true;
//         }else{
//             userwin=compChoice==="Rock"?false:true;
//         }
//         showWinner(userwin);
//     }
// }

// Choices.forEach((choice)=>{
//     choice.addEventListener("click",()=>{
//     const userchoice=choice.getAttribute("id");
//         playGame(userchoice);
//     })
// })

// let userscore=0;
// let compscore=0;
// const choices=document.querySelectorAll(".choice");
// const msg=document.querySelector("#msg");

// const genCompChoice=()=>{
// const options=['Rock','Paper','Scissor'];
// const randIdx=Math.floor(Math.random()*3);
// return options[randIdx];
// }
// const drawGame=()=>{
//     console.log("Your game was draw");
//     msg.innerText="Game was draw.play again"
//     msg.style.backgroundColor="#081b31";
// }
// const showWinner=(userwin, userchoice, compChoice)=>{
//     if(userwin){
//         console.log("You win")
//         msg.innerText=`You win ${userchoice} beats${compChoice}`;
//         msg.style.backgroundColor="Green";
//     }else{
//         console.log("You lose");
//         msg.innerText=`You lose ${compChoice} beats${userchoice}`;
//         msg.style.backgroundColor="Red";
//     }
// }
// const playGame=(userchoice)=>{
//     console.log("user choice=",userchoice);
//     const compChoice=genCompChoice();
//     console.log("comp choice=", compChoice);
//     if(userchoice===compChoice){
//         drawGame();
//     }else{
//         let userwin=true;
//     if(userchoice==="Rock"){
//         userwin=compChoice==="Paper"?false:true;
//     }else if(userchoice==="Paper"){
//         userwin=compChoice==="Scissor"?false:true;
//     }else{
//         userwin=compChoice==="Rock"?false:true;
//     }
//     showWinner(userwin, userchoice, compChoice);
//     }
// }

// choices.forEach((choice)=>{
//     choice.addEventListener("click",()=>{
//         const userchoice=choice.getAttribute("id")
//         playGame(userchoice);
//     })
// })


// let userscore=0;
// let compscore=0;

// const choices=document.querySelectorAll(".choice");
// const msg=document.querySelector("#msg");

// const genCompChoice=()=>{
//     const options=["rock","paper","scissors"]
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx]; //this will return to playGame
// }

// const drawGame=()=>{
//     console.log("game was draw");
//     msg.innerText="game was draw. play again";
//     msg.style.backgroundColor="#081b31";
// }

// const showWinner=(userWin, userchoice, compChoice)=>{
// if (userWin){
//     console.log("you win!");
//     msg.innerText=`you win! ${userchoice} beats ${compChoice}`
//     msg.style.backgroundColor="Green";
// }else{
//     console.log("you lose");
//     msg.innerText=`you lose! ${compChoice} beats ${userchoice}`;
//     msg.style.backgroundColor="Red";
// }
// }

// const playGame=(userchoice)=>{
// console.log("user choice=", userchoice)
// const compChoice=genCompChoice();
// console.log("comp choice=", compChoice);
// //here we already generated user choice now we need to generate computer choice

// if (userchoice===compChoice){
//     //Draw Game
//     drawGame();
// } else{
// let userWin=true;
// if(userchoice==="rock"){
//     //paper, scissor
//     userWin=compChoice==="paper" ? false:true;
// }else if(userchoice==="paper"){
//     //rock, scissors
//     userWin=compChoice==="scissors"?false:true;
// }else {
//     //rock,paper
//     userWin=compChoice==="rock"?false:true;
// }
// showWinner(userWin, userchoice, compChoice);
// }
// }

// choices.forEach((choice)=>{
//         choice.addEventListener("click",() =>{
//         const userchoice=choice.getAttribute("id")    
//         playGame(userchoice);
//     })
// })


// let userscore=0;
// let compscore=0;
// const Choices=document.querySelectorAll(".choice");
// const msg=document.querySelector("#msg");
// const userscorePara=document.querySelector("#user-score");
// const compscorePara=document.querySelector("#comp-score");
// const genCompChoice=()=>{
//     const options=['Rock','Paper','Scissor'];
//     const randIdx=Math.floor(Math.random()*3);
//     return options[randIdx];
// }
// const drawGame=()=>{
//     console.log("Your game was draw");
//     msg.innerText="Game was draw.play again"
//     msg.style.backgroundColor="#081b31";
// }
// const showWinner=(userwin, userchoice, compChoice)=>{
//     if(userwin){
//         userscore++;
//         userscorePara.innerText=userscore;
//         console.log("You win")
//         msg.innerText=`you win ${userchoice} beats ${compChoice}`;
//         msg.style.backgroundColor="Green";
//     }else{
//         compscore++;
//         compscorePara.innerText=compscore;
//         console.log("You lose");
//         msg.innerText=`You lose ${compChoice} beats ${userchoice}`;
//         msg.style.backgroundColor="Red";
//     }
// }
// const playGame=(userchoice)=>{
//     console.log("user choice=", userchoice);
//     const compChoice=genCompChoice();
//     console.log("comp choice=", compChoice);

//     if(userchoice===compChoice){
//         draw();
//     }else{
//         let userwin=true;
//     if(userchoice==="Rock"){
//         userwin=compChoice==="Paper"?false:true;
//     }else if(userchoice==="Paper"){
//         userwin=compChoice==="Scissor"?false:true;
//     }else{
//         userwin=compChoice==="Rock"?false:true;
//     }
//     showWinner(userwin, userchoice, compChoice);
// }
// }
// Choices.forEach((choice)=>{
//     choice.addEventListener("click",()=>{
//     const userchoice=choice.getAttribute("id");
//         playGame(userchoice);
//     })
// })

let userscore=0;
let compscore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userscorePara=document.querySelector("#user-score");
const compscorePara=document.querySelector("#comp-score");
const genCompChoice=()=>{
    const options=["rock","paper","scissors"]
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx]; //this will return to playGame
}

const drawGame=()=>{
    console.log("game was draw");
    msg.innerText="game was draw. play again";
    msg.style.backgroundColor="#081b31";
}

const showWinner=(userWin, userchoice, compChoice)=>{
if (userWin){
    userscore++;
    userscorePara.innerText=userscore;
    console.log("you win!");
    msg.innerText=`you win! ${userchoice} beats ${compChoice}`
    msg.style.backgroundColor="Green";
}else{
    compscore++;
    compscorePara.innerText=compscore;
    console.log("you lose");
    msg.innerText=`you lose! ${compChoice} beats ${userchoice}`;
    msg.style.backgroundColor="Red";
}
}

const playGame=(userchoice)=>{
console.log("user choice=", userchoice)
const compChoice=genCompChoice();
console.log("comp choice=", compChoice);
//here we already generated user choice now we need to generate computer choice

if (userchoice===compChoice){
    //Draw Game
    drawGame();
} else{
let userWin=true;
if(userchoice==="rock"){
    //paper, scissor
    userWin=compChoice==="paper" ? false:true;
}else if(userchoice==="paper"){
    //rock, scissors
    userWin=compChoice==="scissors"?false:true;
}else {
    //rock,paper
    userWin=compChoice==="rock"?false:true;
}
showWinner(userWin, userchoice, compChoice);
}
}

choices.forEach((choice)=>{
        choice.addEventListener("click",() =>{
        const userchoice=choice.getAttribute("id")    
        playGame(userchoice);
    })
})