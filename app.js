const display = document.querySelector('.input-el');
const buttonContainer = document.querySelector('.button-container');

let currentNumber = '';
let firstNumberSet = '';
let currentOperator = '';
let secondNumberSet = '';
let result = '';

const operation = {
    add: (num1, num2) => num1 + num2,
    subtract: (num1, num2) => num1 - num2,
    multiply: (num1, num2) => num1 * num2,
    divide: (num1, num2) => num1 / num2,
};

const calculateFn = function (firstNum, operator, secondNum) {
    switch (operator) {
        case '+':
            result = operation.add(firstNum, secondNum);
            break;
        case '-':
            result = operation.subtract(firstNum, secondNum);
            break;
        case '*':
            result = operation.multiply(firstNum, secondNum);
            break;
        case '/':
            result = operation.divide(firstNum, secondNum);
            break;
    }

    return result;
};

buttonContainer.addEventListener('click', (event) => {
    const buttonType = event.target.dataset.type;
    const buttonValue = event.target.dataset.value;

    switch (buttonType) {
        case 'number':
            currentNumber = buttonValue;
            break;
        case 'operator':
            currentOperator = buttonValue;
            break;
    }

    currentOperator === undefined ? (firstNumberSet += currentNumber) : (secondNumberSet += currentNumber);

    display.value += currentNumber;
});
