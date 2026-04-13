let display = document.getElementById("display");
let memory = 0; 
let angleMode = "DEG"; // Default mode
let historyData = []; // history ko array me store


function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function copyResult() {
    navigator.clipboard.writeText(display.value);
}

function calculate() {
    try {
        let expression = display.value;

        // Replace functions with Math equivalents
        expression = expression.replace(/sin\(/g, "Math.sin(");
        expression = expression.replace(/cos\(/g, "Math.cos(");
        expression = expression.replace(/tan\(/g, "Math.tan(");
        expression = expression.replace(/log\(/g, "Math.log10(");
        expression = expression.replace(/sqrt\(/g, "Math.sqrt(");

        // Handle DEG & RAD 
        if (angleMode === "DEG") {
            expression = expression.replace(
                /(Math\.sin|Math\.cos|Math\.tan)\(([^)]+)\)/g,
                "$1(($2) * Math.PI / 180)"
            );
        }

        let result = eval(expression);
        display.value = result;

        //  Add to history array
        lastAnswer = result;
        historyData.push(`${expression} = ${result}`);

    } catch {
        display.value = "Error";
    }
}

// Show history in input screen
function showHistory() {
    if (historyData.length === 0) {
        display.value = "No History";
    } else {
        display.value = historyData.join(" | ");
    }
}

//  Clear history array
function clearHistory() {
    historyData = [];   // array reset
    display.value = ""; // ✅ input screen bhi clear ho jaayega
}

// Scientific functions
function sin() { display.value += "sin("; }
function cos() { display.value += "cos("; } 
function tan() { display.value += "tan("; } 
function sqrt() { display.value += "sqrt("; } 
function log() { display.value += "log("; }

function power() {
    let value = parseFloat(display.value);
    if (!isNaN(value)) {
        display.value = Math.pow(value, 2);
    }
}

function cubeRoot() { display.value += "Math.cbrt("; }
function ln() { display.value += "Math.log("; }

function factorial() {
    let value = parseInt(display.value);
    if (!isNaN(value) && value >= 0) {
        let result = 1;
        for (let i = 1; i <= value; i++) result *= i;
        display.value = result;
    } else {
        display.value = "Error";
    }
}

function pi() { display.value += Math.PI; }
function e() { display.value += Math.E; }

function percent() {
    let value = parseFloat(display.value);
    if (!isNaN(value)) {
        display.value = value / 100;
    }
}

// Memory functions
function memoryAdd() { memory += parseFloat(display.value) || 0; }
function memorySubtract() { memory -= parseFloat(display.value) || 0; }
function memoryRecall() { display.value = memory; }
function memoryClear() { memory = 0; }

// DEG/RAD toggle 
function toggleAngleMode() { 
    if (angleMode === "DEG") { 
        angleMode = "RAD"; 
        document.getElementById("angleModeBtn").innerText = "RAD";
    } else { 
        angleMode = "DEG";
        document.getElementById("angleModeBtn").innerText = "DEG";
    }
}

function toggleTheme() {
    document.body.classList.toggle("light-theme");
}
 
//New Features You Can Add keyboard shortcuts
document.addEventListener("keydown", function(event) {
    if (event.key === "Enter") calculate();
    if (event.key === "Backspace") deleteLast();
    if (event.key === "Escape") clearDisplay();
});
