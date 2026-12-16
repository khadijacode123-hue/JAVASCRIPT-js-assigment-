
function Question(question, options, answer) {
  this.question = question
  this.options = options
  this.answer = answer
}

var quiz = [
  new Question(
    "What is a constructor function?",
    ["Loop", "Function used to create objects", "Array", "Variable"],
    "Function used to create objects"
  ),

  new Question(
    "Which keyword is used to create an object from a constructor?",
    ["this", "new", "var", "return"],
    "new"
  ),

  new Question(
    "Which keyword refers to the current object?",
    ["new", "function", "this", "var"],
    "this"
  ),

  new Question(
    "How does a constructor function usually start?",
    ["With a function", "With an array", "With a loop", "With a string"],
    "With a function"
  ),

  new Question(
    "What is the purpose of the new keyword?",
    ["Delete object", "Create a new object", "Create an array", "Stop function"],
    "Create a new object"
  ),

  new Question(
    "What are parameters in a constructor function?",
    ["Values received by function", "HTML tags", "CSS properties", "Loops"],
    "Values received by function"
  ),

  new Question(
    "Which keyword is used to define a constructor function?",
    ["object", "new", "function", "this"],
    "function"
  ),

  new Question(
    "Can we create multiple objects using one constructor?",
    ["No", "Yes", "Only one", "Never"],
    "Yes"
  ),

  new Question("What does this.name = name do?",
    ["Creates an array", "Assigns a property to the object", "Deletes a property", "Calls a loop"],
    "Assigns a property to the object"
  ),

  new Question(
    "What is an instance of a constructor?",
    ["A new object created by it", "A CSS class", "A loop", "A variable only"],
    "A new object created by it"
  )
]

var index = 0
var score = 0

function renderQuiz() {

  var quizContainer = document.getElementById("quizContainer")

  var option = document.getElementsByName("option")

  if (index > 0) {
    var isSelected = false
    for (var i = 0; i < option.length; i++) {
      if (option[i].checked) {
        isSelected = true
        if (option[i].value === quiz[index - 1].answer) {
          score++
        }
      }
    }
    if (!isSelected) {
      isSelected = false
      return
    }
  }


  if (!quiz[index]) {
    if (window.opener) {
      window.opener.document.getElementById("mainCard").innerHTML = `
        <h2 style="color: #764ba2; margin-bottom: 10px;">Quiz Completed!</h2>
        <h1 style="color: #2d3748; margin: 20px 0;">Your Final Score: ${score} / ${quiz.length}</h1>
        <button id="nextBtn" onclick="location.reload()">← Back to Home</button>
      `;
    }
    window.close();
    return;
  }

  quizContainer.innerHTML = `
<h4>${quiz[index].question}</h4>
<label><input type="radio" name="option" id="" value="${quiz[index].options[0]}">${quiz[index].options[0]}</label>
<label><input type="radio" name="option" id="" value="${quiz[index].options[1]}">${quiz[index].options[1]}</label>
<label><input type="radio" name="option" id="" value="${quiz[index].options[2]}">${quiz[index].options[2]}</label>
<label><input type="radio" name="option" id="" value="${quiz[index].options[3]}">${quiz[index].options[3]}</label>

`


  index++

}
renderQuiz()