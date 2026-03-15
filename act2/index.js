const fName = document.getElementById("fName");
const mName = document.getElementById("mName");
const lName = document.getElementById("lName");
const display = document.getElementById("fullName");

function generate() {
    if (!(fName.value === "" || mName.value === "" || lName.value === "")) {
        display.innerHTML = fName.value + " " + mName.value + " " + lName.value;
    } else {
        alert("Error! Fill up all text fields");
    }
}

function clearEntries() {
    fName.value = "";
    mName.value = "";
    lName.value = "";
    display.innerHTML = "";
}