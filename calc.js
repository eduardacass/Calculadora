const result = document.querySelector(".result");
const buttons = document.querySelectorAll(".buttons button");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        handleButton(value);
    });
});

function handleButton(value) {

    if (value === "C") {
        clearDisplay();
        return;
    }

    if (value === "=") {
        calculate();
        return;
    }

    addToDisplay(value);
}

function addToDisplay(value) {
    expression += value;
    result.textContent = expression;
}

function clearDisplay() {
    expression = "";
    result.textContent = "0";
}

function calculate() {
    try {
        const formattedExpression = expression
            .replace(/x/g, "*")
            .replace(/,/g, ".");

        const answer = eval(formattedExpression);

        result.textContent = answer;
        expression = answer.toString();

    } catch {
        result.textContent = "Erro";
        expression = "";
    }
}