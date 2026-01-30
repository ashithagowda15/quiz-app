           const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            { text: "High Text Machine Language", correct: false },
            { text: "Hyperlinks Text Mark Language", correct: false },
            { text: "Hyper Text Markup Language", correct: true },
            { text: "Home Tool Markup Language", correct: false }
        ]
    },
    {
        question: "Which language is used for styling web pages?",
        answers: [
            { text: "HTML", correct: false },
            { text: "JavaScript", correct: false },
            { text: "Python", correct: false },
            { text: "CSS", correct: true }
        ]
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        answers: [
            { text: "<link>", correct: false },
            { text: "<href>", correct: false },
            { text: "<a>", correct: true },
            { text: "<url>", correct: false }
        ]
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        answers: [
            { text: "#", correct: false },
            { text: "<!-- -->", correct: false },
            { text: "//", correct: true },
            { text: "/* */", correct: false }
        ]
    },
    {
        question: "Which method prints output in the browser console?",
        answers: [
            { text: "print()", correct: false },
            { text: "write()", correct: false },
            { text: "log()", correct: false },
            { text: "console.log()", correct: true }
        ]
    },
    {
        question: "Which HTML element is used to display images?",
        answers: [
            { text: "<image>", correct: false },
            { text: "<src>", correct: false },
            { text: "<pic>", correct: false },
            { text: "<img>", correct: true }
        ]
    },
    {
        question: "Which CSS property changes text color?",
        answers: [
            { text: "font-style", correct: false },
            { text: "text-align", correct: false },
            { text: "background-color", correct: false },
            { text: "color", correct: true }
        ]
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        answers: [
            { text: "varname", correct: false },
            { text: "int", correct: false },
            { text: "let", correct: true },
            { text: "define", correct: false }
        ]
    },
    {
        question: "Which event occurs when a button is clicked?",
        answers: [
            { text: "onload", correct: false },
            { text: "onmouseover", correct: false },
            { text: "onchange", correct: false },
            { text: "onclick", correct: true }
        ]
    },
    {
        question: "Which keyword is used to create a function in JavaScript?",
        answers: [
            { text: "method", correct: false },
            { text: "func", correct: false },
            { text: "define", correct: false },
            { text: "function", correct: true }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;
let quizEnded = false; // Track if quiz has ended

startQuiz();

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    quizEnded = false;
    nextButton.innerText = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.addEventListener("click", () => selectAnswer(button, answer.correct));
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.style.display = "none";
    answerButtons.innerHTML = "";
}

function selectAnswer(button, correct) {
    if (correct) {
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");
    }

    // Disable all buttons and highlight the correct answer
    Array.from(answerButtons.children).forEach(btn => {
        btn.disabled = true;
        if (btn.innerText === questions[currentQuestionIndex].answers.find(a => a.correct).text) {
            btn.classList.add("correct");
        }
    });

    nextButton.style.display = "block";
}

// Single listener handles both next question and restart
nextButton.addEventListener("click", () => {
    if (quizEnded) {
        startQuiz();
        return;
    }

    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
});

function showScore() {
    resetState();
    questionElement.innerText = `You scored ${score} out of ${questions.length}! 🎉`;
    nextButton.innerText = "Restart";
    nextButton.style.display = "block";
    quizEnded = true; // Mark quiz as ended
}

