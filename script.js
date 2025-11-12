// DOM elements

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");
const music = document.getElementById("background-music");

const goodResult = new Audio('yippee.mp3');
const badResult = new Audio('stupid-town.mp3');



const quizQuestions = [
  {
    question: "whart is the funny number?",
    answers: [
      { text: "67", correct: true },
      { text: "41", correct: false },
      { text: "chimpanzini bananini", correct: false },
      { text: "21", correct: false },
    ],
  },

  {
    question: "How to say thank u in japanese?",
    answers: [
      { text: "konichiwa", correct: false },
      { text: "nihon desu", correct: false },
      { text: "arigato", correct: true },
      { text: "manipulateor", correct: false },
    ],
  },

  {
    question: "most famous machine is?",
    answers: [
      { text: "nuclear reactor", correct: false },
      { text: "khaby lame mechanism", correct: true },
      { text: "turing machine", correct: false },
      { text: "ChatGPT", correct: false },
    ],
  },

  {
    question: "What is OG?",
    answers: [
      { text: "Italian brainrot", correct: false },
      { text: "six seven", correct: false },
      { text: "big chungus", correct: true },
      { text: "phonk", correct: false },
    ],
  },

  {
    question: "What is a burger?",
    answers: [
      { text: "burg", correct: false },
      { text: "er", correct: false },
      { text: "hat dog", correct: false },
      { text: "hellow world", correct: true },
    ],
  },
];


let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;


startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;
  music.play();
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {

  if (answersDisabled) return;

  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;
  music.pause();
  music.currentTime = 0;
  if (percentage === 100) {
    resultMessage.textContent = "you are genus";
    goodResult.play();
  } else if (percentage >= 70) {
    resultMessage.textContent = "aight";
    goodResult.play();
  } else if (percentage <= 60) {
    badResult.volume = 1.0;
    resultMessage.textContent = "You are a D-tier chud";
    badResult.play();
  } 
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}

