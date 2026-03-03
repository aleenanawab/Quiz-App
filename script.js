const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultBox = document.getElementById("result");
const progressBar = document.getElementById("progressBar");
const timerElement = document.getElementById("timer");
const restartBtn = document.getElementById("restartBtn");

const quizData = [
  {
    question: "What is the correct way to declare a variable in JavaScript?",
    options: ["var x = 10;", "int x = 10;", "string x = 10;", "x := 10;"],
    correct: 0
  },
  {
    question: "Which method is used to add an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correct: 0
  },
  {
    question: "Which keyword is used to create a function?",
    options: ["function", "def", "func", "create"],
    correct: 0
  },
  {
    question: "What does DOM stand for?",
    options: [
      "Document Object Model",
      "Data Object Method",
      "Digital Ordinance Model",
      "Desktop Oriented Mode"
    ],
    correct: 0
  }
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  resultBox.classList.add("hidden");
  nextBtn.classList.add("hidden");
  loadQuestion();
}

function loadQuestion() {
  resetState();
  startTimer();

  const questionData = quizData[currentQuestion];
  questionElement.innerText = questionData.question;

  questionData.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.innerText = option;
    button.classList.add(
      "w-full",
      "bg-gray-100",
      "hover:bg-gray-200",
      "py-2",
      "rounded-lg",
      "transition"
    );
    button.addEventListener("click", () => selectAnswer(button, index));
    optionsElement.appendChild(button);
  });

  updateProgress();
}

function resetState() {
  nextBtn.classList.add("hidden");
  optionsElement.innerHTML = "";
  clearInterval(timer);
  timeLeft = 15;
  timerElement.innerText = timeLeft;
}

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timerElement.innerText = timeLeft;

    if (timeLeft === 0) {
      clearInterval(timer);
      showCorrectAnswer();
    }
  }, 1000);
}

function selectAnswer(button, index) {
  clearInterval(timer);
  const correctIndex = quizData[currentQuestion].correct;

  if (index === correctIndex) {
    button.classList.add("bg-green-400");
    score++;
  } else {
    button.classList.add("bg-red-400");
  }

  showCorrectAnswer();
}

function showCorrectAnswer() {
  const buttons = optionsElement.children;
  const correctIndex = quizData[currentQuestion].correct;

  for (let i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
    if (i === correctIndex) {
      buttons[i].classList.add("bg-green-400");
    }
  }

  nextBtn.classList.remove("hidden");
}

function updateProgress() {
  const progress = ((currentQuestion) / quizData.length) * 100;
  progressBar.style.width = `${progress}%`;
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  questionElement.innerText = "";
  optionsElement.innerHTML = "";
  nextBtn.classList.add("hidden");
  progressBar.style.width = "100%";

  resultBox.classList.remove("hidden");
  resultBox.querySelector("h2").innerText =
    `You scored ${score} out of ${quizData.length}`;
}

restartBtn.addEventListener("click", startQuiz);

startQuiz();