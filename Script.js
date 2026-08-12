// ==========================================
// CBT EXAMINATION SYSTEM
// Part 1
// ==========================================

// Sample Questions
const questions = [
    // 20, 50, or even 100 questions...
    


{
    
    question: "1. What does HTML stand for?",
    options: [
        "Hyper Text Markup Language",
        "Hyper Tool Machine Language",
        "Hyperlinks Text Management Language",
        "Home Tool Markup Language"
    ],
    answer: 0
},

{
    
    question: "2. Which language is used to style web pages?",
    options: [
        "HTML",
        "CSS",
        "Java",
        "Python"
    ],
    answer: 1
},

{
    
    question: "3. Which language makes web pages interactive?",
    options: [
        "CSS",
        "HTML",
        "JavaScript",
        "PHP"
    ],
    answer: 2
},

{
    
    question: "4. Which JavaScript loop is best for iterating over arrays?",
    options: ["for", "while", "do...while", "for...of"],
    answer: 3
},

{
    
    question: "5. Which HTML tag displays an image?",
    options: [
        "<picture>",
        "<img>",
        "<image>",
        "<src>"
    ],
    answer: 1
},

{
    
    question: "6. Which CSS property changes text color?",
    options: [
        "font-color",
        "text-color",
        "color",
        "background"
    ],
    answer: 2
},

{
    
    question: "7. Which CSS property changes the background color?",
    options: [
        "background-color",
        "bg-color",
        "background",
        "color"
    ],
    answer: 0
},

{
    
    question: "8. Which symbol is used for an ID selector in CSS?",
    options: [
        ".",
        "#",
        "*",
        "@"
    ],
    answer: 1
},

{
    
    question: "9. Which symbol is used for a class selector?",
    options: [
        ".",
        "#",
        "%",
        "&"
    ],
    answer: 0
},

{
    
    question: "10. Inside which HTML element do we write JavaScript?",
    options: [
        "<script>",
        "<javascript>",
        "<js>",
        "<code>"
    ],
    answer: 0
},

{
    
    question: "11. Which keyword declares a constant in JavaScript?",
    options: [
        "let",
        "const",
        "var",
        "static"
    ],
    answer: 1
},

{
    
    question: "12. Which method prints to the browser console?",
    options: [
        "console.log()",
        "print()",
        "echo()",
        "display()"
    ],
    answer: 0
},

{
    
    question: "13. Which operator checks equality and type?",
    options: [
        "=",
        "==",
        "===",
        "!="
    ],
    answer: 2
},

{
    
    question: "14. Which company developed JavaScript?",
    options: [
        "Microsoft",
        "Netscape",
        "Google",
        "Apple"
    ],
    answer: 1
},

{
    
    question: "15. Which HTML element is used for the largest heading?",
    options: [
        "<head>",
        "<h6>",
        "<heading>",
        "<h1>"
    ],
    answer: 3
},

{
    
    question: "16. Which HTML tag creates an unordered list?",
    options: [
        "<ol>",
        "<ul>",
        "<li>",
        "<list>"
    ],
    answer: 1
},

{
    
    question: "17. Which CSS property controls the size of text?",
    options: [
        "font-size",
        "text-size",
        "size",
        "font-weight"
    ],
    answer: 0
},

{
    
    question: "18. Which JavaScript method displays an alert box?",
    options: [
        "prompt()",
        "confirm()",
        "alert()",
        "console.log()"
    ],
    answer: 2
},

{
    
    question: "19. Which loop executes at least once?",
    options: [
        "for",
        "while",
        "do...while",
        "foreach"
    ],
    answer: 2
},

{
    
    question: "20. Which HTML attribute specifies the URL of a link?",
    options: [
        "href",
        "src",
        "link",
        "url"
    ],
    answer: 0
}

];
// ==========================================
// QUESTION STATUS
// ==========================================

let visited = new Array(questions.length).fill(false);
let review = new Array(questions.length).fill(false);
// ==========================================
// EXAM TIMER
// ==========================================

let hours = 0;
let minutes = 5;
let seconds = 0;


let timerStarted = false;


const timerDisplay = document.getElementById("timer");

const questionGrid = document.getElementById("questionGrid");

const visitCount = document.getElementById("visitCount");
const reviewCount = document.getElementById("reviewCount");
const notVisited = document.getElementById("notVisited");
const ansCount = document.getElementById("ansCount");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const finishBtn = document.querySelector(".finish");
const finishModal = document.getElementById("finishModal");

const continueExam = document.getElementById("continueExam");

const submitExamBtn = document.getElementById("submitExam");

const modalAnswered = document.getElementById("modalAnswered");
const modalRemaining = document.getElementById("modalRemaining");

let examStarted = false;
// ==========================================
// CREATE QUESTION NAVIGATOR
// ==========================================


let currentQuestion = 0;

let answers = new Array(questions.length).fill(null);

// =========================

const questionTitle = document.getElementById("questionTitle");

const optionContainer = document.querySelector(".options");

const currentQuestionNumber =
document.getElementById("currentQuestion");

const totalQuestion =
document.getElementById("totalQuestion");

const answered =
document.getElementById("answered");

// =========================

totalQuestion.textContent = questions.length;

// =========================

function loadQuestion(index) {

    visited[index] = true;

    const q = questions[index];

   questionTitle.textContent = q.question;

    optionContainer.innerHTML = "";

    q.options.forEach((option, i) => {

        const label = document.createElement("label");

        label.className = "option";

        if (answers[index] === i) {

            label.classList.add("selected");
            

        }

        label.innerHTML = `

            <input
                type="radio"
                name="answer"
                value="${i}"
                ${answers[index] === i ? "checked" : ""}
            >

           <span>${String.fromCharCode(65+i)}. ${escapeHTML(option)}</span>

        `;

 label.addEventListener("click", () => {


    answers[index] = i;

    updateAnswered();

    createQuestionPalette();

    updateStatistics();

    loadQuestion(index);

});

   
        optionContainer.appendChild(label);

    });

  currentQuestionNumber.textContent = currentQuestion + 1;

updateProgress();

createQuestionPalette();

updateStatistics();

prevBtn.disabled = currentQuestion === 0;
}
// =========================

function updateAnswered(){

    const total=answers.filter(a=>a!==null).length;

    answered.textContent=total;

}

// =========================

function updateProgress() {

    const progress = document.querySelector(".progress");

    const answeredCount = answers.filter(
        answer => answer !== null && answer !== undefined
    ).length;

    const percentage =
        (answeredCount / questions.length) * 100;

    progress.style.width = percentage + "%";
}
function createQuestionPalette() {

    questionGrid.innerHTML = "";

    questions.forEach((q, index) => {

        const btn = document.createElement("button");

        btn.textContent = index + 1;

        if (index === currentQuestion) {

            btn.classList.add("current");

        } else if (review[index]) {

            btn.classList.add("review");

        } else if (answers[index] !== null) {

            btn.classList.add("answered");

        } else if (visited[index]) {

            btn.classList.add("visited");

        } else {

            btn.classList.add("notvisited");

        }

        btn.addEventListener("click", () => {

            currentQuestion = index;

            loadQuestion(currentQuestion);

        });

        questionGrid.appendChild(btn);

    });

}
// ==========================================
// UPDATE SIDEBAR STATISTICS
// ==========================================

function updateStatistics() {

    const answeredQuestions =
        answers.filter(a => a !== null).length;

    const visitedQuestions =
        visited.filter(v => v).length;

    const reviewQuestions =
        review.filter(r => r).length;

    ansCount.textContent = answeredQuestions;

    visitCount.textContent = visitedQuestions;

    reviewCount.textContent = reviewQuestions;

  document.getElementById("review").textContent = reviewQuestions;


    notVisited.textContent =
        questions.length - visitedQuestions;
}

// ==========================================
// TIMER FUNCTION
// ==========================================

function startTimer() {

    const timer = setInterval(() => {

        if (seconds === 0) {

            if (minutes === 0) {

                if (hours === 0) {

                    clearInterval(timer);

                    submitExam();

                    return;

                }

                hours--;
                minutes = 59;
                seconds = 59;

            } else {

                minutes--;
                seconds = 59;

            }

        } else {

            seconds--;

        }

        timerDisplay.textContent =
            `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

        // Less than 2 minutes

        if (hours === 0 && minutes < 2) {

            timerDisplay.style.color = "#ff4d4d";

            timerDisplay.style.fontWeight = "700";

        }

    }, 1000);

}
// ==========================================
// CALCULATE SCORE
// ==========================================

function calculateScore() {

    let score = 0;

    questions.forEach((question, index) => {

        if (answers[index] === question.answer) {

            score++;

        }

    });

    return score;

}
// ==========================================
// SUBMIT EXAM
// ==========================================

function submitExam() {

    const score = calculateScore();

    const percentage = Math.round(

        (score / questions.length) * 100

    );

    showResult(score, percentage);

}
// ==========================================
// RESULT PAGE
// ==========================================

function showResult(score, percentage) {

    document.body.innerHTML = `

    document.body.innerHTML = ...    
    
    <div class="result-page">

        <div class="result-card">

            <h1>🎉 Examination Completed</h1>

            <div class="score-circle">

                ${percentage}%

            </div>

            <h2>

                Score

                ${score} / ${questions.length}

            </h2>

            <h3>

                ${percentage >= 50

                    ? "✅ PASS"

                    : "❌ FAIL"}

            </h3>

            <button onclick="location.reload()">

                Restart Examination

            </button>

        </div>

    </div>

    `;

}
// ==========================================
// SUBMIT EXAM
// ==========================================

function submitExam() {

    const score = calculateScore();

    const percentage = Math.round(
        (score / questions.length) * 100
    );

    localStorage.setItem(
        "examResult",
        JSON.stringify({
            score,
            percentage,
            answers,
            questions
        })
    );

    showResult(score, percentage);

}
// ==========================================
// RESULT PAGE
// ==========================================

function showResult(score, percentage) {

    const wrong = questions.length - score;

    const skipped = answers.filter(a => a === null).length;

    document.body.innerHTML = `

<div class="result-page">

    <div class="result-card">

        <h1>🎉 Examination Completed</h1>

        <div class="score-circle">

            ${percentage}%

        </div>

        <h2>${score} / ${questions.length}</h2>

        <div class="result-summary">

            <p>✅ Correct : <strong>${score}</strong></p>

            <p>❌ Wrong : <strong>${wrong}</strong></p>

            <p>⚪ Skipped : <strong>${skipped}</strong></p>

        </div>

        <h3>

            ${percentage >= 50

            ? "PASS"

            : "FAIL"}

        </h3>

        <div class="result-buttons">

            <button onclick="reviewAnswers()">

                Review Answers

            </button>

            <button onclick="location.reload()">

                Restart Exam

            </button>

        </div>

    </div>

</div>

`;

}
// ==========================================
// REVIEW ANSWERS
// ==========================================
function escapeHTML(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function reviewAnswers() {

    const data = JSON.parse(

        localStorage.getItem("examResult")

    );

    let html = `

    <div class="review-container">

    <h1>

    Answer Review

    </h1>

    `;

    data.questions.forEach((q,index)=>{

        const userAnswer=data.answers[index];

        const correct=q.answer;

        html+=`

        <div class="review-card">

        <h2>

        Question ${index+1}

        </h2>

        <p>

        ${q.question}

        </p>

        <br>

        <p>

        <strong>

        Your Answer:

        </strong>

        ${

        userAnswer===null

        ?

        "<span style='color:gray;'>Not Answered</span>"

        :

        q.options[userAnswer]

        }

        </p>

        <p>

        <strong>

        Correct Answer:

        </strong>

        ${q.options[correct]}

        </p>

        <p>

        ${

        userAnswer===correct

        ?

        "<span style='color:green;'>✔ Correct</span>"

        :

        "<span style='color:red;'>✖ Wrong</span>"

        }

        </p>

        </div>

        `;

    });

    html+=`

    <button

    onclick="location.reload()"

    class="restart">

    Restart Examination

    </button>

    </div>

    `;

    document.body.innerHTML=html;

}

// =========================

// ==========================
// NEXT BUTTON
// ==========================

document.getElementById("nextBtn").addEventListener("click", () => {

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        loadQuestion(currentQuestion);

    } else {

        alert("You have reached the last question.");

    }

});


// =========================

// ==========================
// PREVIOUS BUTTON
// ==========================


prevBtn.addEventListener("click", () => {

    if (currentQuestion === 0) {
        return;
    }

    currentQuestion--;

    loadQuestion(currentQuestion);

});


// =========================

loadQuestion(currentQuestion);

document.getElementById("reviewBtn")

.addEventListener("click", () => {

    review[currentQuestion] = !review[currentQuestion];

    createQuestionPalette();

    updateStatistics();


});



// =====================================
// START EXAMINATION
// =====================================

const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");
const examPage = document.getElementById("examPage");

startBtn.addEventListener("click", () => {

    // Hide the start screen
    startScreen.style.display = "none";

    // Show the CBT exam
    examPage.style.display = "block";

    // Display the first question
    currentQuestion = 0;
    loadQuestion(currentQuestion);

    startTimer();

});


// =============================
// OPEN FINISH MODAL
// =============================

finishBtn.addEventListener("click", () => {

    const answeredQuestions = answers.filter(answer => answer !== null).length;

    modalAnswered.textContent = answeredQuestions;

    modalRemaining.textContent = questions.length - answeredQuestions;

    finishModal.style.display = "flex";

});

continueExam.addEventListener("click", () => {

    finishModal.style.display = "none";

});

submitExamBtn.addEventListener("click", () => {

    finishModal.style.display = "none";

    submitExam();

});