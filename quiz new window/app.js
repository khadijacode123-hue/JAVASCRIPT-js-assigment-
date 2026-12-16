
function startQuiz() {
    var width = 550;
    var height = 620;

    // Screen ke bilkul center ka hisab lagayein
    var left = (screen.width - width) / 2;
    var top = (screen.height - height) / 2;

    window.open(
        "quiz.html",
        "_blank",
        `width=${width},height=${height},left=${left},top=${top}`
    );
}
