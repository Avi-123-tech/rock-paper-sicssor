

let boxes = document.querySelectorAll(".box")

let yourScore = document.querySelector(".your-score");
let compScore = document.querySelector(".comp-score");
let result = document.querySelector(".result-text")

let choices = ["rock", "paper", "sicssor"]

function genCompChoice () {

    let randomNumber = Math.floor(Math.random() * choices.length)
    
    let randomCompChoice = choices[randomNumber];

    return randomCompChoice
}



boxes.forEach(box => {

    box.addEventListener("click", () => {
        
        let userChoice = box.classList[0];
        let compChoice = genCompChoice();
        console.log(compChoice)

        if(userChoice === compChoice ) {
             
            result.textContent = "Its A Draw"
        }
        if (userChoice === "rock" && compChoice === "paper") {
            result.textContent = "You Won"
        }

        if (userChoice === "rock" && compChoice === "sicssor") {
            result.textContent = "You Won"

        }

        if (userChoice === "paper" && compChoice === "sicssor" ) {
            result.textContent = "You Lose"
        }

        if (userChoice === "paper" && compChoice === "rock") {
            result.textContent = "You Won"

        }

        if (userChoice === "sicssor" && compChoice === "rock") {
            result.textContent = "You Lose"

        }
        if (userChoice === "sicssor" && compChoice === "paper") {
            result.textContent = "You Won"

        }

    })
})

