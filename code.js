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

function operate(operator, a, b) {
    switch(operator) {
        case "-":
            substract(a, b);
            break;
        case "+":
            add(a, b);
            break;
        case "*":
            multiply(a, b);
            break
        case "/":
            divide(a, b);
            break;
    }
}