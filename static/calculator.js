const display = document.getElementById("display");
const previousDisplay = document.getElementById("previous-display");

let expression = "";
let justCalculated = false;

function updateDisplay() {
    if(expression === "") {
        display.textContent = "0";
    } else {
        display.textContent = expression
            .replace(/\*/g, "×")
            .replace(/\//g, "÷");
    }
}

function clearCalculator() {
    expression = "";
    previousDisplay.textContent = "";
    justCalculated = false;

    updateDisplay();
}

function addValue(value) {
    if (justCalculated) {

        if (!["+", "-", "*", "/"].includes(value)) {
            expression = "";
        }
        justCalculated = false;
    }
    expression += value;
    updateDisplay();
}


function backspace() {
    expression = expression.slice(0, -1)
    updateDisplay();
}

function calculate() {
    if(!expression) {
        return;
    }
    try {
        // Only allow calculator characters
        if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }
        // Prevent invalid consecutive operators
        if (/[+\-*/.]$/.test(expression)) {
            throw new Error("Incomplete expression");
        }

        const result = Function(
            `"use strict"; return (${expression})`
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid result");
        }

        previousDisplay.textContent = expression
            .replace(/\*/g, "×")
            .replace(/\//g, "÷")
            + " =";

        expression = String(Number.isInteger(result) ?
            result : Number(result.toFixed(10)) );

        justCalculated = true;
        updateDisplay();

    } catch (error) {
        display.textContent = "error";
        setTimeout(() => {
            expression = "";
            previousDisplay.textContent = "";
            updateDisplay();
        }, 1000);
    }
}


document.querySelectorAll(".calculator-button").forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if(action === "clear") {
            clearCalculator();
            return;
        }
        if(action === "backspace") {
            backspace();
            return;
        }
        if(action === "calculate") {
            calculate();
            return;
        }
        if(value) {
            addValue(value);
        }
    })
});

document.addEventListener("keydown", event => {
    const key = event.key;
    if(/^[0-9+\-*/().]$/.test(key)) {
        addValue(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        backspace();
    } else if (key === "Escape") {
        clearCalculator();
    }
});
