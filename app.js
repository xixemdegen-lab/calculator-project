const display = document.querySelector('.input-el');
const buttonContainer = document.querySelector('.button-container');
const operationDisplay = document.querySelector('.mini-input-el');
const bulb = document.querySelector('.bulb');
const keysDisplay = document.querySelector('.keys-display');

let currentKey = '';
let firstNumberSet = [];
let secondNumberSet = [];
let currentOperator = '';
let result = '';
let isEqualPressed = false;
let dotIsPresent = false;

const operation = {
    add: (num1, num2) => num1 + num2,
    subtract: (num1, num2) => num1 - num2,
    multiply: (num1, num2) => num1 * num2,
    divide: (num1, num2) => num1 / num2,
};

function calculatorFn(keyType, keyValue) {
    let input = '';

    switch (keyType) {
        case 'number':
            operationDisplay.value = '';
            currentKey = keyValue;
            input = currentKey;
            break;
        case 'operator':
            operationDisplay.value = '';
            dotIsPresent = false;
            if (currentOperator !== '' && secondNumberSet.length !== 0) {
                currentKey = '';
                const firstNum = Number(firstNumberSet.join(''));
                const secondNum = Number(secondNumberSet.join(''));
                calculateFn(firstNum, currentOperator, secondNum);
                lightBulbFn('equal');
                displayOperationFn();
                firstNumberSet.length = 0;
                firstNumberSet.push(String(result));
                secondNumberSet = [];
            }
            let lastChar = display.value.at(-1);
            if (firstNumberSet.length > 0) {
                currentOperator = keyValue;
                input = keyValue;

                if ('+-/*'.includes(lastChar)) {
                    display.value = display.value.slice(0, -1);
                }
            }
            currentKey = '';
            break;
        case 'equal':
            if (firstNumberSet.length === 0) {
                currentKey = '';
                break;
            }
            lightBulbFn('equal');
            displayOperationFn();
            dotIsPresent = false;
            currentKey = '';
            const firstNum = Number(firstNumberSet.join(''));
            const secondNum = Number(secondNumberSet.join(''));
            calculateFn(firstNum, currentOperator, secondNum);
            secondNumberSet = [];
            isEqualPressed = true;
            currentOperator = '';
            setTimeout(() => {
                keysDisplay.textContent = '';
            }, 500);
            break;
        case 'clear':
            if (firstNumberSet.length === 0) {
                currentKey = '';
                break;
            }
            lightBulbFn('clear');
            clearFn();
            break;
        case 'dot':
            operationDisplay.value = '';
            if (dotIsPresent) {
                currentKey = '';
                break;
            }
            currentKey = keyValue;
            input = currentKey;
            dotIsPresent = true;

            break;
        case 'delete':
            if (firstNumberSet.length === 0) {
                currentKey = '';
                break;
            }
            lightBulbFn('delete');
            deleteFn();
            return;
    }

    if (isEqualPressed) {
        firstNumberSet.length = 0;
        firstNumberSet.push(String(result));

        if (firstNumberSet.length === 1) {
            firstNumberSet = String(firstNumberSet).split('');
        }

        isEqualPressed = false;
    }

    if (currentOperator === '' && currentKey !== '') {
        firstNumberSet.push(currentKey);
    }
    if (currentOperator !== '') {
        currentKey !== '' ? secondNumberSet.push(currentKey) : '';
    }

    displayFn(input);
    console.log(firstNumberSet);
    console.log(currentOperator);
    console.log(secondNumberSet);
    console.log(result);
}

function calculateFn(firstNum, operator, secondNum) {
    display.value = '';
    let outCome;
    switch (operator) {
        case '+':
            outCome = operation.add(firstNum, secondNum);
            Number.isInteger(outCome) ? (result = outCome) : (result = outCome.toFixed(1));
            break;
        case '-':
            outCome = operation.subtract(firstNum, secondNum);
            Number.isInteger(outCome) ? (result = outCome) : (result = outCome.toFixed(1));
            break;
        case '*':
            outCome = operation.multiply(firstNum, secondNum);
            Number.isInteger(outCome) ? (result = outCome) : (result = outCome.toFixed(1));
            break;
        case '/':
            outCome = operation.divide(firstNum, secondNum);
            Number.isInteger(outCome) ? (result = outCome) : (result = outCome.toFixed(1));
            break;
        default:
            result = firstNum;
            break;
    }

    firstNumberSet.length !== 0 && currentOperator !== '' && secondNumberSet.length === 0 ? (result = firstNum) : '';

    display.value = result;
}

function clearFn() {
    operationDisplay.value = '';
    isEqualPressed = false;
    dotIsPresent = false;
    currentKey = '';
    firstNumberSet = [];
    currentOperator = '';
    secondNumberSet = [];
    result = '';
    display.value = '';
}

function displayFn(displayInput) {
    display.value += displayInput;
}

function deleteFn() {
    operationDisplay.value = '';
    if (secondNumberSet.length > 0) {
        secondNumberSet.pop();
    } else if (currentOperator !== '' && secondNumberSet.length < 1 && firstNumberSet.length > 0) {
        currentOperator = '';
    } else if (firstNumberSet.length > 0 && secondNumberSet.length < 1 && currentOperator === '') {
        firstNumberSet.pop();
        if (isEqualPressed) {
            result = String(firstNumberSet).split(',').join('');
        }
        if (result === '' && currentOperator === '' && firstNumberSet.length < 1) {
            firstNumberSet = [];
            clearFn();
        }
    }
    display.value = display.value.slice(0, -1);
    console.log(firstNumberSet);
    console.log(currentOperator);
    console.log(secondNumberSet);
}

function displayOperationFn() {
    const firstnumber = String(firstNumberSet).split(',').join('');
    const secondNumber = String(secondNumberSet).split(',').join('');

    operationDisplay.value = `${firstnumber} ${currentOperator} ${secondNumber}`;
}

function lightBulbFn(activity) {
    switch (activity) {
        case 'equal':
            bulb.classList.add('bulb-equal');
            setTimeout(() => {
                bulb.classList.remove('bulb-equal');
            }, 200);
            break;
        case 'delete':
            bulb.classList.add('bulb-delete');
            setTimeout(() => {
                bulb.classList.remove('bulb-delete');
            }, 200);
            break;
        case 'clear':
            bulb.classList.add('bulb-clear');
            setTimeout(() => {
                bulb.classList.remove('bulb-clear');
            }, 200);
            return;
    }
}

buttonContainer.addEventListener('click', (event) => {
    const buttonType = event.target.dataset.type;
    const buttonValue = event.target.dataset.value;

    calculatorFn(buttonType, buttonValue);
});

document.addEventListener('keydown', (event) => {
    const operators = '+-*/';
    const numbers = '0123456789';
    const equal = 'Enter';
    const deletes = 'Backspace';
    const clear = 'Escape';
    const dot = '.';

    event.preventDefault();
    if (event.key === 'Shift') {
        return;
    }

    let buttonType;
    let buttonValue;

    if (operators.includes(event.key)) {
        buttonType = 'operator';
        buttonValue = event.key;
        console.log(buttonType);
        console.log(buttonValue);
    } else if (numbers.includes(event.key)) {
        buttonType = 'number';
        buttonValue = event.key;
        console.log(buttonType);
        console.log(buttonValue);
    } else if (event.key === equal) {
        console.log(buttonType);
        buttonType = 'equal';
        buttonValue = event.key;
    } else if (event.key === deletes) {
        console.log(buttonType);
        buttonType = 'delete';
        buttonValue = event.key;
    } else if (event.key === clear) {
        console.log(buttonType);
        buttonType = 'clear';
        buttonValue = event.key;
    } else if (event.key === dot) {
        buttonType = 'dot';
        buttonValue = event.key;
        console.log(buttonType);
        console.log(buttonValue);
    }

    calculatorFn(buttonType, buttonValue);
    keysDisplay.textContent += ` ${buttonValue}`;
});
