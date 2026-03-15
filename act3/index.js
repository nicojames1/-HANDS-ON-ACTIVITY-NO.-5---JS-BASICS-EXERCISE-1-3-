const numInput = document.getElementById("numInput");
const listDisplay = document.getElementById("numberList");
let numbers = [];

function insert() {
    if (numInput.value !== "") {
        const val = parseFloat(numInput.value);
        numbers.push(val);
        
        // Update List Display
        listDisplay.innerHTML = numbers.join("<br>");
        
        // Calculate Stats
        const sum = numbers.reduce((a, b) => a + b, 0);
        const high = Math.max(...numbers);
        const low = Math.min(...numbers);
        
        document.getElementById("listSum").innerHTML = sum;
        document.getElementById("listHigh").innerHTML = high;
        document.getElementById("listLow").innerHTML = low;
        
        numInput.value = ""; // Clear input for next number
    } else {
        alert("Please enter a number");
    }
}

function deleteAll() {
    numbers = [];
    listDisplay.innerHTML = "";
    document.getElementById("listSum").innerHTML = "";
    document.getElementById("listHigh").innerHTML = "";
    document.getElementById("listLow").innerHTML = "";
    numInput.value = "";
}