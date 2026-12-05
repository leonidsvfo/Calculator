function add(a, b) {
    let adding = Number(a) + Number(b);
    const textnode = document.createTextNode(adding);
    paraResult.appendChild(textnode);
    document.getElementById('operation').appendChild(paraResult);
    paraResult.style.cssText = `
        display: flex;
        flex-direction: row;
        font-size: 40px
    `;
    adding += result;
}

function substract(a, b) {
    let substracting = Number(a) - Number(b);
    const textnode = document.createTextNode(substracting);
    paraResult.appendChild(textnode);
    document.getElementById('operation').appendChild(paraResult);
    paraResult.style.cssText = `
        display: flex;
        flex-direction: row;
        font-size: 40px
    `;
    substracting += result;
}

function multiply(a, b) {
    let multiplying = Number(a) * Number(b);
    const textnode = document.createTextNode(multiplying);
    paraResult.appendChild(textnode);
    document.getElementById('operation').appendChild(paraResult);
    paraResult.style.cssText = `
        display: flex;
        flex-direction: row;
        font-size: 40px
    `;
    multiplying += result;
}

function divide(a, b) {
    let divinding = Number(a) / Number(b);
    const textnode = document.createTextNode(divinding);
    paraResult.appendChild(textnode);
    document.getElementById('operation').appendChild(paraResult);
    paraResult.style.cssText = `
        display: flex;
        flex-direction: row;
        font-size: 40px
    `;
    divinding += result;
}

function clearBox(elementID){
    document.getElementById(elementID).innerHTML = "";
}
document.getElementById('cancel').addEventListener("click", () => {
    textnode().remove()
    result = '';
    secondNumber =  '';
    operator = '';
    firstNumber = '';
});

// result
document.getElementById('result').addEventListener("click", () => {
    document.getElementById
    if (operator === '+') {
        add(firstNumber, secondNumber);
    } else if (operator === '-') {
        substract(firstNumber, secondNumber) 
    } else if (operator === '*') {
        multiply(firstNumber, secondNumber)
    } else if (operator === '/') {
        divide(firstNumber, secondNumber)
    } else if (operator === '' || firstNumber === '' || secondNumber === '') {
        alert('Nothing to calculate')
    }
});

//creates text node for numbers and operator
function textnode(text){
    return document.createTextNode(text)
}


const paraFirstNum = document.createElement("p");
let firstNumber = '';

const paraOperator = document.createElement("p");
let operator = '';

const paraSecondNum = document.createElement("p");
let secondNumber =  '';

const paraResult = document.createElement("p");
let result = '';

// a click on a button of a number would call addTextNode 
document.getElementById('one').addEventListener("click", () => addNumber('1'));
document.getElementById('two').addEventListener("click", () => addNumber('2'));
document.getElementById('three').addEventListener("click", () => addNumber('3'));
document.getElementById('four').addEventListener("click", () => addNumber('4'));
document.getElementById('five').addEventListener("click", () => addNumber('5'));
document.getElementById('six').addEventListener("click", () => addNumber('6'));
document.getElementById('seven').addEventListener("click", () => addNumber('7'));
document.getElementById('eight').addEventListener("click", () => addNumber('8'));
document.getElementById('nine').addEventListener("click", () => addNumber('9'));

//  operators buttons
document.getElementById('adding').addEventListener("click", () => addOperatorNode('+'));
document.getElementById('substract').addEventListener("click", () => addOperatorNode('-'));
document.getElementById('multiply').addEventListener("click", () => addOperatorNode('*'));
document.getElementById('divide').addEventListener("click", () => addOperatorNode('/'));

// it appends the number selected inside the paraFirstNum element
function addNumber(text) {    
    if (operator === '') {
        firstNumber += text;
        paraFirstNum.appendChild(textnode(text));
        document.getElementById('operation').appendChild(paraFirstNum);
        paraFirstNum.style.cssText = `
            display: flex;
            flex-direction: row;
            font-size: 40px
        `;
    } else {
        secondNumber += text;
        paraSecondNum.appendChild(textnode(text));
        document.getElementById('operation').appendChild(paraSecondNum);
        paraSecondNum.style.cssText = `
            display: flex;
            flex-direction: row;
            font-size: 40px
        `;
    }
}

// this function would assign the operator
function addOperatorNode(text) {
    paraOperator.textContent = ''
    paraOperator.appendChild(textnode(text));
    document.getElementById('operation').appendChild(paraOperator);
    paraOperator.style.cssText = `
        display: flex;
        flex-direction: row;
        font-size: 40px;
    `;
    operator = text;
}