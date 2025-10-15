// develop a calculator for app for an OS
// This is a simple calculator application that can perform basic arithmetic operation - addition, subtraction, multiplication, and division.




// Determine arithmetic functions

function add(a, b) {
    const result = a + b;
    addToHistory("+", a, b, result);
    return result;
}

function subtract(a, b) {
    const result = a - b;
    addToHistory("-", a, b, result);
    return result;
}

function multiply(a, b) {
    const result = a * b;
    addToHistory("*", a, b, result);
    return result;
}

function divide(a, b) {
    if (b === 0) {
        throw new Error("Division by zero is not allowed.");
    }
    const result = a / b;
    addToHistory("/", a, b, result);
    return result;
}

// History of calculations
let history = []

function addToHistory(operation, a, b, result) {
    history.push({ operation, a, b, result });
}

function displayHistory() {
    if (history.length === 0) {
        console.log("No calculations yet.");
    } else {
        for (let i = 0; i < history.length; i++) {
            const calc = history[i];
            console.log(`${calc.a} ${calc.operation} ${calc.b} = ${calc.result}`);
        }
    }
}


