let playerName = "";
let level = "";
let score = 0;
let questionCount = 0;
const totalQuestions = 5;

let num1, num2, correctAnswer;

function startQuiz() {
  playerName = document.getElementById("name").value;
  level = document.getElementById("level").value;

  if (playerName.trim() === "") {
    alert("Please enter your name!");
    return;
  }

  document.getElementById("startScreen").classList.add("hidden");
  document.getElementById("quizScreen").classList.remove("hidden");

  document.getElementById("playerName").innerText =
    "👦 Player: " + playerName;

  generateQuestion();
}

function generateQuestion() {
  questionCount++;
  document.getElementById("qNo").innerText = questionCount;

  let max;

  if (level === "simple") max = 10;
  else if (level === "intermediate") max = 20;
  else max = 50;

  num1 = Math.floor(Math.random() * max) + 1;
  num2 = Math.floor(Math.random() * max) + 1;

  const ops = ["+", "-", "*"];
  const op = ops[Math.floor(Math.random() * ops.length)];

  if (op === "+") correctAnswer = num1 + num2;
  if (op === "-") correctAnswer = num1 - num2;
  if (op === "*") correctAnswer = num1 * num2;

  document.getElementById("question").innerText =
    `${num1} ${op} ${num2} = ?`;

  document.getElementById("answer").value = "";
  document.getElementById("result").innerText = "";
}

function checkAnswer() {
  let userAns = Number(document.getElementById("answer").value);
  let result = document.getElementById("result");

  if (userAns === correctAnswer) {
    score += 2;
    result.innerText = "✅ Correct! +2";
    result.style.color = "green";
  } else {
    score -= 1;
    result.innerText = "❌ Wrong! -1";
    result.style.color = "red";
  }

  document.getElementById("score").innerText = score;

  setTimeout(() => {
    if (questionCount < totalQuestions) {
      generateQuestion();
    } else {
      endQuiz();
    }
  }, 1000);
}

function endQuiz() {
  document.getElementById("quizScreen").classList.add("hidden");
  document.getElementById("endScreen").classList.remove("hidden");

  document.getElementById("finalScore").innerText =
    `${playerName}, your final score is ${score} ⭐`;
}

function restartQuiz() {
  score = 0;
  questionCount = 0;

  document.getElementById("endScreen").classList.add("hidden");
  document.getElementById("startScreen").classList.remove("hidden");

  document.getElementById("score").innerText = "0";
}
