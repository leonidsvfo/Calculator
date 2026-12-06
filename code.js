const paraFirstNum = document.createElement("p");
let firstNumber = '';

const paraOperator = document.createElement("p");
let operator = '';

const paraSecondNum = document.createElement("p");
let secondNumber =  '';

const paraResult = document.createElement("p");
let result = '';

//creates text node for numbers and operator
function textnode(text){
    return document.createTextNode(text)
}

// passing the three variables for the operation using the 'equal' button
document.getElementById('result').addEventListener("click", () => {
    paraFirstNum.textContent = "";
    paraSecondNum.textContent = "";
    paraOperator.textContent = "";
    getResult(firstNumber, secondNumber, operator)
});

function getResult(a, b, operator) {
    let result = ''
    if(operator === '+'){
        result = Number(a) + Number(b);
    } else if (operator === '-'){
        result = Number(a) - Number(b);
    } else if (operator === '*'){
        result = Number(a) * Number(b);
    } else if (operator === '/'){
        result = Number(a) / Number(b);
    }
    const textnode = document.createTextNode(result);
    paraResult.appendChild(textnode);
    document.getElementById('operation').appendChild(paraResult);
    paraResult.style.cssText = `
        display: flex;
        flex-direction: row;
        font-size: 40px
    `;
    adding += result;
}

// cancel function
function clearBox(elementID){
    document.getElementById(elementID).innerHTML = "";
}
document.getElementById('cancel').addEventListener("click", () => {
    paraFirstNum.textContent = "";
    paraSecondNum.textContent = "";
    paraOperator.textContent = "";
    paraResult.textContent = "";
    result = '';
    secondNumber =  '';
    operator = '';
    firstNumber = '';
});

// a click on a button of a number would call addTextNode 
document.getElementById('zero').addEventListener("click", () => addNumber('0'));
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