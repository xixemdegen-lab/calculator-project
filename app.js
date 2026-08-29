const display = document.querySelector('.input-el');
const buttonContainer = document.querySelector('.button-container');

let currentNumber = '';
let firstNumberSet = '';
let currentOperator = '';
let secondNumberSet = '';
let result = '';

buttonContainer.addEventListener('click', (event) => {
    const buttonType = event.target.dataset.type;
    const buttonValue = event.target.dataset.value;
});
