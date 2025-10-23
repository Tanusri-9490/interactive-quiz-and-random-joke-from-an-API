let quizData = [];
let currentQuestion = 0;
let score = 0;

const quizSection = document.getElementById("quiz-section");
const homeScreen = document.getElementById("home-screen");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

// Navigation
document.getElementById("startQuizBtn").addEventListener("click", () => {
  homeScreen.classList.add("hidden");
  quizSection.classList.remove("hidden");
  fetchQuizData();
});

document.getElementById("backHomeQuiz").addEventListener("click", () => {
  quizSection.classList.add("hidden");
  homeScreen.classList.remove("hidden");
  currentQuestion = 0;
  score = 0;
});

// Theme toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  themeToggle.textContent = document.body.classList.contains("dark-mode") ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// Fetch quiz data
async function fetchQuizData() {
  const res = await fetch("https://opentdb.com/api.php?amount=10&category=18&type=multiple");
  const data = await res.json();
  quizData = data.results.map(item => ({
    question: decodeHTML(item.question),
    options: shuffle([...item.incorrect_answers.map(decodeHTML), decodeHTML(item.correct_answer)]),
    answer: decodeHTML(item.correct_answer)
  }));
  loadQuestion();
}

function decodeHTML(str) {
  const txt = document.createElement("textarea");
  txt.innerHTML = str;
  return txt.value;
}

function shuffle(arr) { return arr.sort(() => Math.random() - 0.5); }

function loadQuestion() {
  const current = quizData[currentQuestion];
  questionEl.textContent = `Q${currentQuestion + 1}. ${current.question}`;
  optionsEl.innerHTML = "";

  current.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.classList.add("option");
    btn.textContent = opt;
    btn.addEventListener("click", () => selectOption(btn, current.answer));
    optionsEl.appendChild(btn);
  });

  nextBtn.classList.add("hidden");
  resultEl.classList.add("hidden");
}

function selectOption(selected, correct) {
  document.querySelectorAll(".option").forEach(btn => btn.disabled = true);
  if (selected.textContent === correct) {
    selected.classList.add("correct");
    score++;
  } else {
    selected.classList.add("wrong");
  }
  nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) loadQuestion();
  else showResult();
});

function showResult() {
  questionEl.textContent = "🎉 Quiz Completed!";
  optionsEl.innerHTML = "";
  resultEl.textContent = `You scored ${score} / ${quizData.length}`;
  resultEl.classList.remove("hidden");
  nextBtn.classList.add("hidden");
}
