function calculate() {

    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    let operation = document.getElementById("operation").value;

    let result;

    if (operation === "+") {
        result = a + b;
    }

    else if (operation === "-") {
        result = a - b;
    }

    else if (operation === "*") {
        result = a * b;
    }

    else if (operation === "/") {
        if (b === 0) {
            result = "Cannot divide by zero";
        }
        else {
            result = a / b;
        }
    }

    document.getElementById("result").innerText = "Result: " + result;
}