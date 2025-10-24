const questions = [
  {
    question: "Qual é o passado de 'go'?",
    answers: ["goed", "went", "gone", "goes"],
    correct: "went"
  },
  {
    question: "Como se diz 'eu estudarei' em inglês?",
    answers: ["I study", "I studied", "I will study", "I am study"],
    correct: "I will study"
  },
  {
    question: "Qual frase está no Present Continuous?",
    answers: ["I am eating", "I eat", "I ate", "I will eat"],
    correct: "I am eating"
  },
  {
    question: "Qual é o passado de 'have'?",
    answers: ["haved", "has", "had", "having"],
    correct: "had"
  },
  {
    question: "Como se diz 'nós fomos' em inglês?",
    answers: ["we go", "we gone", "we went", "we going"],
    correct: "we went"
  },
  {
    question: "Escolha o futuro simples de 'play':",
    answers: ["I will play", "I am play", "I played", "I plays"],
    correct: "I will play"
  },
  {
    question: "Qual frase está no Past Simple?",
    answers: ["I watch TV", "I watched TV", "I watching TV", "I will watch TV"],
    correct: "I watched TV"
  },
  {
    question: "Como se diz 'ela está estudando'?",
    answers: ["She study", "She is studying", "She studied", "She studies"],
    correct: "She is studying"
  },
  {
    question: "Qual é o verbo 'be' no passado para 'they'?",
    answers: ["is", "was", "are", "were"],
    correct: "were"
  },
  {
    question: "Complete: I ____ eat pizza tomorrow.",
    answers: ["will", "was", "did", "am"],
    correct: "will"
  }
];

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextButton = document.getElementById("next-btn");
const resultContainer = document.getElementById("result-container");
const resultText = document.getElementById("result-text");
const restartButton = document.getElementById("restart-btn");

let currentQuestionIndex = 0;
let score = 0;

function startGame() {
  currentQuestionIndex = 0;
  score = 0;
  resultContainer.classList.add("hidden");
  document.getElementById("quiz-container").classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  resetState();
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;
  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.addEventListener("click", selectAnswer);
    answersElement.appendChild(button);
  });
}

function resetState() {
  nextButton.style.display = "none";
  answersElement.innerHTML = "";
}

function selectAnswer(e) {
  const selectedButton = e.target;
  const correct = selectedButton.textContent === questions[currentQuestionIndex].correct;

  if (correct) {
    selectedButton.classList.add("correct");
    score++;
  } else {
    selectedButton.classList.add("wrong");
  }

  Array.from(answersElement.children).forEach(button => {
    if (button.textContent === questions[currentQuestionIndex].correct) {
      button.classList.add("correct");
    }
    button.disabled = true;
  });

  nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quiz-container").classList.add("hidden");
  resultContainer.classList.remove("hidden");
  if (score === questions.length) {
    resultText.textContent = "🎉 Você acertou tudo e FUGIU DA ESCOLA!";
  } else {
    resultText.textContent = `💀 Joel te capturou! Você acertou ${score} de ${questions.length}.`;
  }
}

restartButton.addEventListener("click", startGame);

startGame();