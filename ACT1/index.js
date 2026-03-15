const n1 = document.getElementById("num1");
const n2 = document.getElementById("num2");

function calculate() {
    if (!(n1.value === "" || n2.value === "")) {
        const val1 = parseFloat(n1.value);
        const val2 = parseFloat(n2.value);

        document.getElementById("sum").innerHTML = val1 + val2;
        document.getElementById("diff").innerHTML = val1 - val2;
        document.getElementById("prod").innerHTML = val1 * val2;
        document.getElementById("quot").innerHTML = val2 !== 0 ? val1 / val2 : "Cannot divide by zero";
    } else {
        alert("Error! Please enter both numbers.");
    }
}

function clearCalc() {
    n1.value = "";
    n2.value = "";
    document.getElementById("sum").innerHTML = "";
    document.getElementById("diff").innerHTML = "";
    document.getElementById("prod").innerHTML = "";
    document.getElementById("quot").innerHTML = "";
}