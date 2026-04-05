const quizData = [
  {
    question: "What is HTML?",
    answers: ["Programming Language", "Markup Language", "Database"],
    correct: "Markup Language"
  },
  {
    question: "What is CSS used for?",
    answers: ["Structure", "Styling", "Logic"],
    correct: "Styling"
  }
];

let current = 0;

function loadQuestion() {
  const q = quizData[current];
  document.getElementById("question").innerText = q.question;

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  q.answers.forEach(ans => {
    const btn = document.createElement("button");
    btn.innerText = ans;
    btn.onclick = () => checkAnswer(ans);
    answersDiv.appendChild(btn);
  });
}

function checkAnswer(answer) {
  if (answer === quizData[current].correct) {
    alert("Correct!");
  } else {
    alert("Wrong!");
  }
}

function nextQuestion() {
  current++;
  if (current < quizData.length) {
    loadQuestion();
  } else {
    document.getElementById("quiz").innerHTML = "<h3>Quiz Completed 🎉</h3>";
  }
}

/* 🌐 API Fetch (Joke API) */
function getJoke() {
  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(res => res.json())
    .then(data => {
      document.getElementById("joke").innerText =
        data.setup + " - " + data.punchline;
    });
}

loadQuestion();