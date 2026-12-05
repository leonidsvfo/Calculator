function add(a, b) {
    return a + b
}

function substract(a, b) {
    return a - b
}

function multiply(a, b) {
    return a * b
}

function divide(a, b) {
    return a / b
}

// a click on a button of a number would call addTextNode 
document.getElementById('one').addEventListener("click", () => addFirstNumber('1'));
document.getElementById('two').addEventListener("click", () => addFirstNumber('2'));
document.getElementById('three').addEventListener("click", () => addFirstNumber('3'));
document.getElementById('four').addEventListener("click", () => addFirstNumber('4'));
document.getElementById('five').addEventListener("click", () => addFirstNumber('5'));
document.getElementById('six').addEventListener("click", () => addFirstNumber('6'));
document.getElementById('seven').addEventListener("click", () => addFirstNumber('7'));
document.getElementById('eight').addEventListener("click", () => addFirstNumber('8'));
document.getElementById('nine').addEventListener("click", () => addFirstNumber('9'));

//  operators buttons
document.getElementById('adding').addEventListener("click", () => addOperatorNode('+'));
document.getElementById('substract').addEventListener("click", () => addOperatorNode('-'));
document.getElementById('multiply').addEventListener("click", () => addOperatorNode('*'));
document.getElementById('divide').addEventListener("click", () => addOperatorNode('/'));

// it creates a node element where the first number would be store
const firstNumber = document.createElement("p");

// a variable to store the first complete number
let firstNumberComplete = ''

// it creates a node element where the text content of a operatore would be store
const para = document.createElement("p");

// a variable to store the operator
let operatorComplete = ''

// it creates a node element where the second number would be store
const secondNumber = document.createElement("p");

// it creates a text node of a number selected inside the firstNumber element
function addFirstNumber(text) {    
    const textnode = document.createTextNode(text);
    firstNumber.appendChild(textnode);
    document.getElementById('operation').appendChild(firstNumber);
    firstNumber.style.cssText = `
        display: flex;
        flex-direction: row;
        font-size: 40px
    `;
    firstNumberComplete += text;
}

// this function would assign the operator
function addOperatorNode(stringOperator) {
    para.textContent = ''
    const textnode = document.createTextNode(stringOperator);
    para.appendChild(textnode);
    document.getElementById('operation').appendChild(para);
    para.style.cssText = `
        display: flex;
        flex-direction: row;
        font-size: 40px;
    `;
    operatorComplete = stringOperator;
}

// it creates a text node of a number selected inside the secondNumber element
function addSecondNumber(text) {    
    const textnode = document.createTextNode(text);
    secondNumber.appendChild(textnode);
    document.getElementById('operation').appendChild(secondNumber);
    secondNumber.style.cssText = `
        display: flex;
        flex-direction: row;
        font-size: 40px
    `;
    firstNumberComplete += text;
}