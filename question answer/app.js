
var questions = [
    {
        ques1: "What is HTML used for?",
        opt1: "A) Styling web pages",
        opt2: "B) Creating web page structure",
        opt3: "C) Database management",
        opt4: "D) Programming games",
        ans: "B) Creating web page structure"
    },
    {
        ques1: "Which tag is used for the largest heading?",
        opt1: "A) <h6>",
        opt2: "B) <h3>",
        opt3: "C) <h1>",
        opt4: "D) <head>",
        ans: "C) <h1>"
    },
    {
        ques1: "Which tag is used to create a paragraph?",
        opt1: "A) <p>",
        opt2: "B) <div>",
        opt3: "C) <br>",
        opt4: "D) <h1>",
        ans: "A) <p>"
    },
    {
        ques1: "Which attribute is used to provide an image path?",
        opt1: "A) href",
        opt2: "B) alt",
        opt3: "C) src",
        opt4: "D) title",
        ans: "C) src"
    },
    {
        ques1: "Which tag is used to create a hyperlink?",
        opt1: "A) <p>",
        opt2: "B) <a>",
        opt3: "C) <img>",
        opt4: "D) <link>",
        ans: "B) <a>"
    },
    {
        ques1: "Which tag creates an ordered list?",
        opt1: "A) <ul>",
        opt2: "B) <li>",
        opt3: "C) <ol>",
        opt4: "D) <dl>",
        ans: "C) <ol>"
    },
    {
        ques1: "Which tag is used to insert a line break?",
        opt1: "A) <hr>",
        opt2: "B) <br>",
        opt3: "C) <p>",
        opt4: "D) <break>",
        ans: "B) <br>"
    },
    {
        ques1: "Which section contains webpage content?",
        opt1: "A) <head>",
        opt2: "B) <title>",
        opt3: "C) <meta>",
        opt4: "D) <body>",
        ans: "D) <body>"
    },
    {
        ques1: "Which tag is used to display a table row?",
        opt1: "A) <td>",
        opt2: "B) <tr>",
        opt3: "C) <th>",
        opt4: "D) <table>",
        ans: "B) <tr>"
    },
    {
        ques1: "Which tag is used to create an unordered list?",
        opt1: "A) <ol>",
        opt2: "B) <li>",
        opt3: "C) <ul>",
        opt4: "D) <list>",
        ans: "C) <ul>"
    }
];

var index = 0;
var score = 0;

var question = document.getElementById("question");
var options = document.getElementById("options");

function showQuestions() {
    var currentQuestion = questions[index];

    question.innerHTML = currentQuestion.ques1;

    options.innerHTML = `
        <button onclick="checkAnswer(0)">${currentQuestion.opt1.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</button>
        <button onclick="checkAnswer(1)">${currentQuestion.opt2.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</button>
        <button onclick="checkAnswer(2)">${currentQuestion.opt3.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</button>
        <button onclick="checkAnswer(3)">${currentQuestion.opt4.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</button>
    `;
}

function checkAnswer(selectedOption) {
    var currentQuestion = questions[index];
    var selectedAnswer = [
        currentQuestion.opt1,
        currentQuestion.opt2,
        currentQuestion.opt3,
        currentQuestion.opt4
    ];

    if (selectedAnswer[selectedOption] == currentQuestion.ans) {
        score++;
    }

    index++;

    if (index < questions.length) {
        showQuestions();
    }
    else {
        question.innerHTML = "<h1>Quiz Complete</h1>";
        options.innerHTML = "Your Score is " + score + " / " + questions.length;
    }
}

showQuestions();
