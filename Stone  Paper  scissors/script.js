let playerScore = 0;
let aiScore = 0;
let round = 1;

const choices = ["Stone", "Paper", "Scissors"];

const penalties = [
    "🎤 Sing a song!",
    "💪 Do 10 pushups!",
    "🕺 Dance for 10 seconds!",
    "😂 Tell a joke!",
    "🤖 Talk like a robot for 30 sec!"
];

function play(playerChoice){

    const aiChoice = choices[Math.floor(Math.random()*3)];
    let resultText = `You chose: ${playerChoice}<br>AI chose: ${aiChoice}<br><br>`;

    if(playerChoice === aiChoice){
        resultText += `<span class="draw">🤝 DRAW!</span>`;
    }
    else if(
        (playerChoice==="Stone" && aiChoice==="Scissors") ||
        (playerChoice==="Paper" && aiChoice==="Stone") ||
        (playerChoice==="Scissors" && aiChoice==="Paper")
    ){
        playerScore++;
        resultText += `<span class="win">🏆 You WIN!</span>`;
    }
    else{
        aiScore++;
        const penalty = penalties[Math.floor(Math.random()*penalties.length)];
        resultText += `<span class="lose">😈 You LOST! Penalty: ${penalty}</span>`;
    }

    document.getElementById("result").innerHTML = resultText;
    document.getElementById("playerScore").textContent = playerScore;
    document.getElementById("aiScore").textContent = aiScore;

    // AUTO NEXT TURN
    round++;
    setTimeout(() => {
        document.getElementById("round").textContent = "Round: " + round;
        document.getElementById("result").innerHTML =
            "🎮 Next Turn! Choose your move...";
    }, 1500);
}
