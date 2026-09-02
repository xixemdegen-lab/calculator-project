const display = document.querySelector('.input-el');
const buttonContainer = document.querySelector('.button-container');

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

buttonContainer.addEventListener('click', (event) => {
    const buttonType = event.target.dataset.type;
    const buttonValue = event.target.dataset.value;

    let input = '';

    switch (buttonType) {
        case 'number':
            currentKey = buttonValue;
            input = currentKey;
            break;
        case 'operator':
            dotIsPresent = false;
            if (currentOperator !== '') {
                currentKey = '';
                const firstNum = Number(firstNumberSet.join(''));
                const secondNum = Number(secondNumberSet.join(''));
                calculateFn(firstNum, currentOperator, secondNum);
                firstNumberSet.length = 0;
                firstNumberSet.push(String(result));
                secondNumberSet = [];
            }
            let lastChar = display.value.at(-1);
            if (firstNumberSet.length > 0) {
                currentOperator = buttonValue;
                input = buttonValue;

                if ('+-/*'.includes(lastChar)) {
                    display.value = display.value.slice(0, -1);
                }
            }
            currentKey = '';
            break;
        case 'equal':
            dotIsPresent = false;
            currentKey = '';
            const firstNum = Number(firstNumberSet.join(''));
            const secondNum = Number(secondNumberSet.join(''));
            calculateFn(firstNum, currentOperator, secondNum);
            secondNumberSet = [];
            isEqualPressed = true;
            currentOperator = '';
            break;
        case 'clear':
            clearFn();
            break;
        case 'dot':
            if (dotIsPresent) {
                currentKey = '';
                break;
            }
            currentKey = buttonValue;
            input = currentKey;
            dotIsPresent = true;

            break;
        case 'delete':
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
});
