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


document.getElementById('one').addEventListener("click", () => addTextNode('1'));
document.getElementById('two').addEventListener("click", () => addTextNode('2'));
document.getElementById('three').addEventListener("click", () => addTextNode('3'));
document.getElementById('four').addEventListener("click", () => addTextNode('4'));
document.getElementById('five').addEventListener("click", () => addTextNode('5'));
document.getElementById('six').addEventListener("click", () => addTextNode('6'));
document.getElementById('seven').addEventListener("click", () => addTextNode('7'));
document.getElementById('eight').addEventListener("click", () => addTextNode('8'));
document.getElementById('nine').addEventListener("click", () => addTextNode('9'));

const firstNumber = document.createElement("p");

const operator = document.createElement("p");


function addTextNode(text) {    
    const textnode = document.createTextNode(text);
    firstNumber.appendChild(textnode);
    document.getElementById('operation').appendChild(firstNumber);
    firstNumber.style.cssText = `
        display: flex;
        flex-direction: row;
        font-size: 40px
    `
}

/*
function operate(operator, a, b) {
    switch(operator) {
        case "minus":
            substract(a, b);
            break;
        case "plus":
            add(a, b);
            break;
        case "times":
            multiply(a, b);
            break
        case "divide":
            divide(a, b);
            break;
    }
}

let firstNumerComplete = firstNumber.textContent;
*/