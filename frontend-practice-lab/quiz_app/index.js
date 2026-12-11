const questions = [
    {
        question: "india's national animal",
        answers: [
            { text: "cheetah", correct: false },
            { text: "tiger", correct: true },
            { text: "elephant", correct: false },
            { text: "monkey", correct: false }
        ]
    },
    {
        question: "india's largest animal",
        answers: [
            { text: "cheetah", correct: false },
            { text: "tiger", correct: false },
            { text: "elephant", correct: true },
            { text: "monkey", correct: false }
        ]
    },
    {
        question: "india's national bird",
        answers: [
            { text: "parrot", correct: false },
            { text: "cock", correct: false },
            { text: "peacock", correct: true },
            { text: "crow", correct: false }
        ]
    },
    {
        question: "india's largest state",
        answers: [
            { text: "kerala", correct: false },
            { text: "telegana", correct: false },
            { text: "ap", correct: false },
            { text: "rajasthan", correct: true }
        ]
    }
];

const questionElement = document.getElementById("questionele");
const button = document.querySelectorAll(".btn");
const next = document.getElementById("next");

let curentIndex = 0;
let score = 0;

function startQuiz() {
    curentIndex = 0;
    score = 0;
    next.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    const curentQuestion = questions[curentIndex];

    questionElement.innerHTML =
        `${curentIndex + 1}. ${curentQuestion.question}`;

    button.forEach((btn, index) => {
        btn.innerText = curentQuestion.answers[index].text;
        btn.dataset.correct = curentQuestion.answers[index].correct;

        btn.classList.remove("correct");
        btn.classList.remove("wrong");
        btn.disabled = false;
    });
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("wrong");
    }

    button.forEach(btn => {
        if (btn.dataset.correct === "true") {
            btn.classList.add("correct");
        }

        btn.disabled = true;
    });
}

button.forEach(btn => {
    btn.addEventListener("click", selectAnswer);
});

next.addEventListener("click", () => {
    curentIndex++;

    if (curentIndex < questions.length) {
        showQuestion();
    } else {
        questionElement.innerHTML =
            `Quiz Finished! Score: ${score}/${questions.length}`;

        button.forEach(btn => {
            btn.style.display = "none";
        });

        next.style.display = "none";
    }
});

startQuiz();