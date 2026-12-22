const STORE_KEY = "orneksorular-v1";

const examLabel = document.getElementById("examLabel");
const questionLabel = document.getElementById("questionLabel");
const progressLabel = document.getElementById("progressLabel");
const questionBody = document.getElementById("questionBody");
const solutionBody = document.getElementById("solutionBody");
const solutionBtn = document.getElementById("solutionBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const correctTick = document.getElementById("correctTick");
const quizView = document.getElementById("quizView");
const resultView = document.getElementById("resultView");
const summaryText = document.getElementById("summaryText");
const reviewList = document.getElementById("reviewList");
const reviewBtn = document.getElementById("reviewBtn");
const restartBtn = document.getElementById("restartBtn");

const total = QUESTIONS.length;
let index = 0;
let marks = Array(total).fill(false);
let solutionOpen = false;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (!saved || !Array.isArray(saved.marks) || saved.marks.length !== total) return;
    marks = saved.marks.map(Boolean);
    index = Math.min(Math.max(Number(saved.index) || 0, 0), total - 1);
  } catch (err) {
    marks = Array(total).fill(false);
    index = 0;
  }
}

function saveState() {
  localStorage.setItem(STORE_KEY, JSON.stringify({ index, marks }));
}

function renderQuestion() {
  const item = QUESTIONS[index];
  quizView.classList.remove("hidden");
  resultView.classList.add("hidden");
  examLabel.textContent = item.exam;
  questionLabel.textContent = "Soru " + item.no;
  progressLabel.textContent = (index + 1) + " / " + total;
  questionBody.innerHTML = item.question;
  solutionBody.innerHTML = "<h3>Çözüm</h3>" + item.solution;
  solutionBody.classList.toggle("hidden", !solutionOpen);
  solutionBtn.textContent = solutionOpen ? "Çözümü gizle" : "Çözümü göster";
  correctTick.checked = marks[index];
  prevBtn.disabled = index === 0;
  nextBtn.textContent = index === total - 1 ? "Sonucu gör" : "Sonraki";
  saveState();
}

function showResult() {
  const correct = marks.filter(Boolean).length;
  const wrong = total - correct;
  quizView.classList.add("hidden");
  resultView.classList.remove("hidden");
  examLabel.textContent = "Tüm sınavlar";
  questionLabel.textContent = "Özet";
  progressLabel.textContent = total + " / " + total;
  summaryText.textContent = total + " sorudan " + correct + " doğru, " + wrong + " yanlış.";
  reviewList.innerHTML = QUESTIONS.map((item, i) => {
    const state = marks[i] ? "doğru" : "yanlış";
    return "<li><button type=\"button\" data-index=\"" + i + "\">" +
      item.exam + " · Soru " + item.no + "</button> — " + state + "</li>";
  }).join("");
}

correctTick.addEventListener("change", () => {
  marks[index] = correctTick.checked;
  saveState();
});

solutionBtn.addEventListener("click", () => {
  solutionOpen = !solutionOpen;
  solutionBody.classList.toggle("hidden", !solutionOpen);
  solutionBtn.textContent = solutionOpen ? "Çözümü gizle" : "Çözümü göster";
});

prevBtn.addEventListener("click", () => {
  if (index === 0) return;
  index -= 1;
  solutionOpen = false;
  renderQuestion();
});

nextBtn.addEventListener("click", () => {
  if (index === total - 1) {
    showResult();
    return;
  }
  index += 1;
  solutionOpen = false;
  renderQuestion();
});

reviewBtn.addEventListener("click", () => {
  solutionOpen = false;
  renderQuestion();
});

restartBtn.addEventListener("click", () => {
  marks = Array(total).fill(false);
  index = 0;
  solutionOpen = false;
  renderQuestion();
});

reviewList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-index]");
  if (!button) return;
  index = Number(button.dataset.index);
  solutionOpen = false;
  renderQuestion();
});

document.addEventListener("keydown", (event) => {
  if (resultView.classList.contains("hidden") === false) return;
  if (event.key === "ArrowRight") nextBtn.click();
  if (event.key === "ArrowLeft") prevBtn.click();
});

loadState();
renderQuestion();
