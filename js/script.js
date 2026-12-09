console.log("script.js connected!");

let questions = document.querySelectorAll(".question-block");
let userAnswers = {};

questions.forEach(function(question, index) {
    let buttons = question.querySelectorAll(".answer-btn");

    buttons.forEach(function(button) {
        button.addEventListener("click", function() {
            buttons.forEach(function(btn) {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");
            userAnswers[index] = button.dataset.answer;

            console.log(userAnswers);
        });
    });
});

function displayResult() {
    let score = 0;
    let result = document.getElementById("result-text");

    document.getElementById("result-container").style.display = "block";

    if (Object.keys(userAnswers).length !== questions.length) {
        result.textContent = "Please answer all four questions.";
        return;
    }

    Object.values(userAnswers).forEach(function(answer) {
        if (answer === "A" || answer === "C") {
            score++;
        }
    });

    if (score >= 3) {
        result.textContent = "You are the Competitor! You enjoy winning and challenging yourself.";
    } else {
        result.textContent = "You are the Endurance Athlete! You focus on consistency and personal improvement.";
    }
}

document.getElementById("show-result").addEventListener("click", displayResult);
