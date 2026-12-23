/*
 * Practical 4 - Unit 4: JavaScript Fundamentals
 * Interactive Simple Calculator
 * Student Name: Naman Kumar Gaurav | ERP No.: RU-26-01418
 */

// Selecting DOM elements
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("result-box");
const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");

const addBtn = document.getElementById("btn-add");
const subBtn = document.getElementById("btn-sub");
const mulBtn = document.getElementById("btn-mul");
const divBtn = document.getElementById("btn-div");
const clearBtn = document.getElementById("btn-clear");

// Separate functions for each mathematical operation
function addNumbers(a, b) {
    return a + b;
}

function subtractNumbers(a, b) {
    return a - b;
}

function multiplyNumbers(a, b) {
    return a * b;
}

function divideNumbers(a, b) {
    // Conditional statement to prevent division by zero
    if (b === 0) {
        return null;
    }
    return a / b;
}

// Helper function to format decimal numbers cleanly
function formatNumber(value) {
    if (Number.isInteger(value)) {
        return value.toString();
    }
    return Number(value.toFixed(6)).toString();
}

// Helper function to read and validate inputs
function getValidatedNumbers() {
    const raw1 = num1Input.value.trim();
    const raw2 = num2Input.value.trim();

    if (raw1 === "" || raw2 === "") {
        showError("Missing Input", "Please enter both numbers.");
        return null;
    }

    const a = parseFloat(raw1);
    const b = parseFloat(raw2);

    if (Number.isNaN(a) || Number.isNaN(b)) {
        showError("Invalid Input", "Please enter valid numeric values.");
        return null;
    }

    return { a, b };
}

// DOM update functions
function showResult(expressionText, value) {
    resultBox.classList.remove("error");
    resultBox.classList.add("success");
    expressionEl.textContent = expressionText;
    resultEl.textContent = formatNumber(value);
}

function showError(expressionText, message) {
    resultBox.classList.remove("success");
    resultBox.classList.add("error");
    expressionEl.textContent = expressionText;
    resultEl.textContent = message;
}

function clearCalculator() {
    num1Input.value = "";
    num2Input.value = "";
    resultBox.classList.remove("success", "error");
    expressionEl.textContent = "Waiting for input...";
    resultEl.textContent = "—";
    num1Input.focus();
}

// Event listeners using addEventListener()
addBtn.addEventListener("click", function () {
    const values = getValidatedNumbers();
    if (!values) return;
    const answer = addNumbers(values.a, values.b);
    showResult(`${values.a} + ${values.b} =`, answer);
});

subBtn.addEventListener("click", function () {
    const values = getValidatedNumbers();
    if (!values) return;
    const answer = subtractNumbers(values.a, values.b);
    showResult(`${values.a} − ${values.b} =`, answer);
});

mulBtn.addEventListener("click", function () {
    const values = getValidatedNumbers();
    if (!values) return;
    const answer = multiplyNumbers(values.a, values.b);
    showResult(`${values.a} × ${values.b} =`, answer);
});

divBtn.addEventListener("click", function () {
    const values = getValidatedNumbers();
    if (!values) return;

    // Check for division by zero using conditional statement
    const answer = divideNumbers(values.a, values.b);
    if (answer === null) {
        showError(`${values.a} ÷ ${values.b}`, "Cannot divide by zero!");
        return;
    }
    showResult(`${values.a} ÷ ${values.b} =`, answer);
});

clearBtn.addEventListener("click", clearCalculator);
