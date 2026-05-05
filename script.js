let display = document.getElementById('result');
let expression = '';

function appendNumber(num) {
    expression += num;
    updateDisplay();
}

function appendOperator(op) {
    if (expression === '' && op !== '.') return;
    
    // Prevent multiple operators in a row (except for decimal point)
    const lastChar = expression.slice(-1);
    if ('+-*/.'.includes(lastChar) && op !== '.') {
        expression = expression.slice(0, -1) + op;
    } else if (op === '.' && lastChar === '.') {
        return; // Prevent multiple decimal points
    } else if (op === '.' && '+-*/'.includes(lastChar)) {
        return; // Prevent decimal after operator
    } else {
        expression += op;
    }
    
    updateDisplay();
}

function clearDisplay() {
    expression = '';
    updateDisplay();
}

function deleteLast() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

function calculate() {
    if (expression === '') return;
    
    try {
        // Use Function constructor for safer evaluation
        const result = Function('"use strict"; return (' + expression + ')')();
        
        // Round to avoid floating point errors
        const roundedResult = Math.round(result * 100000000) / 100000000;
        
        expression = roundedResult.toString();
        updateDisplay();
    } catch (error) {
        display.value = 'Error';
        expression = '';
    }
}

function updateDisplay() {
    display.value = expression || '0';
}

// Keyboard support
document.addEventListener('keydown', (event) => {
    if (event.key >= '0' && event.key <= '9') {
        appendNumber(event.key);
    } else if (event.key === '.') {
        appendOperator('.');
    } else if (event.key === '+' || event.key === '-' || event.key === '*' || event.key === '/') {
        appendOperator(event.key);
    } else if (event.key === 'Enter') {
        calculate();
    } else if (event.key === 'Backspace') {
        deleteLast();
    } else if (event.key === 'Escape') {
        clearDisplay();
    }
});