const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks and Text Markup Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        correct: 2
    },
    {
        question: "Which is used for web page logic?",
        options: ["HTML", "CSS", "Python", "JavaScript"],
        correct: 3
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsForm = document.getElementById("options-form");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("next-btn");

function loadQuestion() {
    const q = questions[currentQuestion];
    questionEl.textContent = q.question;

    q.options.forEach((option, index) => {
        document.getElementById("option" + index).textContent = option;
    });

    optionsForm.reset();
}

nextBtn.addEventListener("click", function () {
    const selectedOption = document.querySelector('input[name="option"]:checked');

    if (!selectedOption) {
        alert("Please select an answer before proceeding.");
        return;
    }

    if (parseInt(selectedOption.value) === questions[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showScore();
    }
});

function showScore() {
    questionEl.textContent = "Quiz Completed!";
    optionsForm.style.display = "none";
    nextBtn.style.display = "none";
    scoreEl.textContent = `Your Score: ${score} / ${questions.length}`;
}

loadQuestion();
