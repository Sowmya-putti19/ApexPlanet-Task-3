// =======================
// Interactive Quiz
// =======================
const quizData = [
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "JavaScript", "Python"],
    answer: "CSS"
  },
  {
    question: "Which tag is used to include JavaScript in HTML?",
    options: ["&lt;link&gt;", "&lt;script&gt;", "&lt;style&gt;", "&lt;meta&gt;"],
    answer: "&lt;script&gt;"
  },
  {
    question: "Which HTML tag is used to display an image?",
    options: ["&lt;image&gt;", "&lt;img&gt;", "&lt;src&gt;", "&lt;picture&gt;"],
    answer: "&lt;img&gt;"
  },
  {
    question: "Which method is used to fetch data from an API in JavaScript?",
    options: ["getData()", "fetch()", "request()", "apiCall()"],
    answer: "fetch()"
  },
  {
    question: "Which CSS property controls text size?",
    options: ["font-style", "text-size", "font-size", "text-weight"],
    answer: "font-size"
  }
];

const quizContainer = document.getElementById("quiz-container");

quizData.forEach((q, index) => {
  const div = document.createElement("div");
  div.classList.add("question-block");
  div.innerHTML = `
    <p>${index + 1}. ${q.question}</p>
    ${q.options
      .map(
        option =>
          `<label><input type="radio" name="q${index}" value="${option}"> ${option}</label><br>`
      )
      .join("")}
  `;
  quizContainer.appendChild(div);
});

document.getElementById("submitQuiz").addEventListener("click", () => {
  let score = 0;
  quizData.forEach((q, index) => {
    const answer = document.querySelector(`input[name="q${index}"]:checked`);
    if (answer && answer.value === q.answer) score++;
  });
  document.getElementById("quizResult").textContent = `You scored ${score} out of ${quizData.length}`;
});

// =======================
// Image Carousel
// =======================
const carouselImages = [
  "https://picsum.photos/id/1015/600/400",  // nature
  "https://picsum.photos/id/1025/600/400",  // dog
  "https://picsum.photos/id/1003/600/400",  // mountains
  "https://picsum.photos/id/1041/600/400",  // city
  "https://picsum.photos/id/1062/600/400"   // beach
];
let currentIndex = 0;

const carouselImage = document.getElementById("carouselImage");
document.getElementById("prevBtn").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + carouselImages.length) % carouselImages.length;
  carouselImage.src = carouselImages[currentIndex];
});
document.getElementById("nextBtn").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % carouselImages.length;
  carouselImage.src = carouselImages[currentIndex];
});

// =======================
// Section Toggle
// =======================
document.getElementById("showQuiz").addEventListener("click", () => {
  document.getElementById("quiz").classList.remove("hidden");
  document.getElementById("carousel").classList.add("hidden");
});
document.getElementById("showCarousel").addEventListener("click", () => {
  document.getElementById("carousel").classList.remove("hidden");
  document.getElementById("quiz").classList.add("hidden");
});

// =======================
// Fetch Data from API
// =======================
document.getElementById("fetchJoke").addEventListener("click", async () => {
  const res = await fetch("https://official-joke-api.appspot.com/random_joke");
  const data = await res.json();
  document.getElementById("jokeText").textContent = `${data.setup} - ${data.punchline}`;
});