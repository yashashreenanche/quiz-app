const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "Hyperlinks and Text Markup Language",
            "Home Tool Markup Language",
            "Hyper Tool Markup Language"
        ],
        correct: 0,
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Colorful Style Sheets",
            "Creative Style Sheets"
        ],
        correct: 1,
    },
    {
        question: "Inside which HTML element do we put the JavaScript?",
        options: [
            "<js>",
            "<scripting>",
            "<javascript>",
            "<script>"
        ],
        correct: 3,
    },
    {
        question: "Which of the following is correct about features of JavaScript?",
        options: [
            "It can not handle dates and time.",
            "JavaScript is a object-based scripting language.",
            "JavaScript is not an interpreter based scripting language.",
            "All of the above"
        ],
        correct: 1,
    }
];

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const startBtn = document.getElementById('start-btn');
const quiz = document.getElementById('quiz');
const optionsEl = document.getElementById('options');
const questionEl = document.getElementById('question');
const trackerEl = document.getElementById('question-tracker');
const progressBar = document.getElementById('progress-bar');
const submitBtn = document.getElementById('submit');
const resultEl = document.getElementById('result');
const scoreText = document.getElementById('score-text');
const reloadBtn = document.getElementById('reload');
const quizFooter = document.querySelector('.quiz-footer');

let currentQuiz = 0;
let score = 0;
let selectedOption = null;

startBtn.addEventListener('click', () => {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    loadQuiz();
});

function loadQuiz() {
    selectedOption = null;
    submitBtn.disabled = true;
    optionsEl.innerHTML = '';
    
    // Trigger re-animation
    questionEl.classList.remove('animate-in');
    void questionEl.offsetWidth; // trigger reflow
    questionEl.classList.add('animate-in');
    
    const currentQuizData = quizData[currentQuiz];
    questionEl.innerText = currentQuizData.question;
    trackerEl.innerText = `Question ${currentQuiz + 1} of ${quizData.length}`;
    
    // Update progress bar
    const progressPercentage = ((currentQuiz) / quizData.length) * 100;
    progressBar.style.width = `${progressPercentage}%`;

    currentQuizData.options.forEach((option, index) => {
        const li = document.createElement('li');
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectOption(index, button));
        li.appendChild(button);
        optionsEl.appendChild(li);
    });
}

function selectOption(index, buttonEl) {
    selectedOption = index;
    
    // Remove selected class from all option buttons
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });

    // Add selected class to the clicked button
    buttonEl.classList.add('selected');
    submitBtn.disabled = false;
}

submitBtn.addEventListener('click', () => {
    if (selectedOption !== null) {
        if (selectedOption === quizData[currentQuiz].correct) {
            score++;
        }

        currentQuiz++;

        if (currentQuiz < quizData.length) {
            loadQuiz();
        } else {
            // Update progress bar to 100% at the end
            progressBar.style.width = '100%';
            
            setTimeout(() => {
                quizScreen.classList.add('hidden');
                resultEl.classList.remove('hidden');
                scoreText.innerHTML = `You scored <span>${score}</span> out of ${quizData.length}`;
            }, 400); // slight delay for the progress bar to finish animating
        }
    }
});

reloadBtn.addEventListener('click', () => {
    currentQuiz = 0;
    score = 0;
    resultEl.classList.add('hidden');
    startScreen.classList.remove('hidden');
});
