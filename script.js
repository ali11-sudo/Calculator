let firstNum = '';
let secondNum = '';
let operator = '';
let displayValue = '0';

const display = document.querySelector('#display');

function operate(op, a, b) {
    a = parseFloat(a);
    b = parseFloat(b);
    switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return b === 0 ? "Snarky Error" : a / b;
    }
}

function updateDisplay() {
    display.textContent = displayValue.toString().substring(0, 10);
}

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', (e) => {
        const val = e.target.getAttribute('data-key');

        if (!isNaN(val) || val === '.') {
            // Handle number input
            if (displayValue === '0' || displayValue === firstNum) displayValue = '';
            if (val === '.' && displayValue.includes('.')) return;
            displayValue += val;
            updateDisplay();
        } else if (['+', '-', '*', '/'].includes(val)) {
            // Handle operator input
            if (firstNum && operator) {
                secondNum = displayValue;
                displayValue = operate(operator, firstNum, secondNum);
                updateDisplay();
            }
            firstNum = displayValue;
            operator = val;
        } else if (val === 'c') {
            firstNum = secondNum = operator = '';
            displayValue = '0';
            updateDisplay();
        }
    });
});

document.querySelector('#equals').addEventListener('click', () => {
    if (firstNum && operator) {
        secondNum = displayValue;
        displayValue = operate(operator, firstNum, secondNum);
        updateDisplay();
        firstNum = displayValue; // Allow chaining
        operator = '';
    }
});