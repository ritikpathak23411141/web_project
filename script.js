const quizData = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyper Tool Multi Language"],
        correct: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "Python", "C++"],
        correct: 1
    },
    {
        question: "Which is a JavaScript framework?",
        options: ["Django", "Laravel", "React", "Flask"],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let timer;
let timeLeft = 15;

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);

function startQuiz() {
    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");
    loadQuestion();
}

function loadQuestion() {
    resetState();
    const questionObj = quizData[currentQuestion];

    document.getElementById("question").innerText = questionObj.question;
    document.getElementById("progress-text").innerText =
        `Question ${currentQuestion + 1} of ${quizData.length}`;

    document.getElementById("progress-bar-fill").style.width =
        `${((currentQuestion) / quizData.length) * 100}%`;

    const optionsContainer = document.getElementById("options");

    questionObj.options.forEach((option, index) => {
        const div = document.createElement("div");
        div.classList.add("option");
        div.innerText = option;

        div.addEventListener("click", () => {
            document.querySelectorAll(".option").forEach(opt => opt.classList.remove("selected"));
            div.classList.add("selected");
            selectedAnswer = index;
        });

        optionsContainer.appendChild(div);
    });

    startTimer();
}

function resetState() {
    selectedAnswer = null;
    timeLeft = 15;
    document.getElementById("options").innerHTML = "";
    document.getElementById("timer").innerText = "Time: 15";
    clearInterval(timer);
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").innerText = "Time: " + timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function nextQuestion() {
    if (selectedAnswer === quizData[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");

    const percentage = (score / quizData.length) * 100;
    document.getElementById("final-score").innerText =
        `Your Score: ${score} / ${quizData.length} (${percentage}%)`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("start-screen").classList.remove("hidden");
}
