const questions = [
  {
    question: "What is 2 + 2?",
    answers: ["2", "4", "6", "8"],
    correct: "4"
  },
  {
    question: "Capital of India?",
    answers: ["Chennai", "Delhi", "Mumbai", "Kolkata"],
    correct: "Delhi"
  },
  {
    question: "Which language runs in browser?",
    answers: ["Java", "C", "Python", "JavaScript"],
    correct: "JavaScript"
  }
];

let currentIndex = 0;
let score = 0;
let selectedAnswer = null;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next");

// Load Question
function loadQuestion() {
  let currentQ = questions[currentIndex];
  questionEl.innerText = currentQ.question;

  answersEl.innerHTML = "";
  selectedAnswer = null;

  currentQ.answers.forEach(answer => {
    let btn = document.createElement("button");
    btn.innerText = answer;

    btn.onclick = () => {
      const buttons = document.querySelectorAll("#answers button");
      buttons.forEach(b => b.style.background = "#007bff");

      btn.style.background = "green";
      selectedAnswer = answer;
    };

    answersEl.appendChild(btn);
  });
}

// Next Button Logic
nextBtn.onclick = () => {
  if (selectedAnswer === null) {
    alert("Please select an answer!");
    return;
  }

  if (selectedAnswer === questions[currentIndex].correct) {
    score++;
  }

  currentIndex++;

  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
};

// Show Result
function showResult() {
  questionEl.innerText = "Your Score: " + score + "/" + questions.length;
  answersEl.innerHTML = "";

  nextBtn.innerText = "Restart";
  nextBtn.onclick = restartQuiz;
}

// Restart Quiz
function restartQuiz() {
  currentIndex = 0;
  score = 0;
  nextBtn.innerText = "Next";
  nextBtn.onclick = nextHandler;
  loadQuestion();
}

// Fix handler reset
function nextHandler() {
  nextBtn.onclick = () => {
    if (selectedAnswer === null) {
      alert("Please select an answer!");
      return;
    }

    if (selectedAnswer === questions[currentIndex].correct) {
      score++;
    }

    currentIndex++;

    if (currentIndex < questions.length) {
      loadQuestion();
    } else {
      showResult();
    }
  };
}

// Initialize
nextHandler();
loadQuestion();