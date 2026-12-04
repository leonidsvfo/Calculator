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
        default:
            return "invalid operator"
    }
    if (typeof(a) !== "number" && typeof(b) !== "number") {
        console.log(`${a} and ${b} are not a numbers`)
    }
    if (typeof(a) !== "number") {
        console.log(`${a} is not a number`)
    }
    if (typeof(b) !== "number") {
        console.log(`${b} is not a number`)
    }   
}