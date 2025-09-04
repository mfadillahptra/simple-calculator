const display = document.getElementById('result');
let currentExpression = '';

function appendNumber(number) {
    currentExpression += number;
    updateDisplay();
}

function appendOperation(operation) {
    // Prevent adding multiple operators consecutively
    const lastChar = currentExpression.slice(-1);
    if (['+', '-', '*', '/'].includes(lastChar) && ['+', '-', '*', '/'].includes(operation)) {
        // Replace the last operator with the new one
        currentExpression = currentExpression.slice(0, -1) + operation;
    } else if (currentExpression !== '') {
        currentExpression += operation;
    }
    updateDisplay();
}

function clearDisplay() {
    currentExpression = '';
    updateDisplay();
}

function calculateResult() {
    try {
        // Using eval is not recommended for complex applications due to security risks,
        // but it is acceptable for this simple calculator.
        const result = eval(currentExpression);
        if (result === Infinity || isNaN(result)) {
            currentExpression = 'Error';
        } else {
            currentExpression = String(result);
        }
    } catch (error) {
        currentExpression = 'Error';
    }
    updateDisplay();
}

function updateDisplay() {
    display.value = currentExpression;
}

// Initialize display
clearDisplay();
