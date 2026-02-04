const display = document.getElementById("display");
const historyDisplay = document.getElementById("history");
const modeToggle = document.getElementById("mode-toggle");
const modeText = document.getElementById("mode-text");
const calculator = document.querySelector(".calculator");
const sciKeys = document.getElementById("scientific-keys");

let isScientificMode = false;

// Mode Toggle Listener
modeToggle.addEventListener("change", () => {
    isScientificMode = modeToggle.checked;
    if (isScientificMode) {
        modeText.innerText = "Scientific";
        calculator.classList.add("scientific-mode");
    } else {
        modeText.innerText = "Normal";
        calculator.classList.remove("scientific-mode");
    }
});

// Append value to display
function append(value) {
    if (display.innerText === "0" || display.innerText === "Error") {
        display.innerText = value;
    } else {
        display.innerText += value;
    }
    scrollToEnd();
}

// Clear display
function clearDisplay() {
    display.innerText = "0";
    historyDisplay.innerText = "";
}

// Delete last character
function deleteLast() {
    if (display.innerText === "Error") {
        display.innerText = "0";
    } else if (display.innerText.length === 1) {
        display.innerText = "0";
    } else {
        display.innerText = display.innerText.slice(0, -1);
    }
}

// Calculate result
function calculate() {
    let expression = display.innerText;
    historyDisplay.innerText = expression + " ="; // Update history

    // Replace scientific symbols with Math functions
    expression = expression
        .replace(/sin\(/g, 'Math.sin(')
        .replace(/cos\(/g, 'Math.cos(')
        .replace(/tan\(/g, 'Math.tan(')
        .replace(/log\(/g, 'Math.log10(')
        .replace(/sqrt\(/g, 'Math.sqrt(')
        .replace(/PI/g, 'Math.PI');

    try {
        // Safe evaluation
        let result = new Function('return ' + expression)();

        if (!isFinite(result) || isNaN(result)) {
            display.innerText = "Error";
        } else {
            // Round to avoid floating point issues
            display.innerText = Math.round(result * 100000000) / 100000000;
        }
    } catch (error) {
        display.innerText = "Error";
    }
}

// Scroll to end of display
function scrollToEnd() {
    display.scrollLeft = display.scrollWidth;
}

/* 🔥 KEYBOARD SUPPORT 🔥 */
document.addEventListener("keydown", function (event) {
    const key = event.key;
    const validKeys = "0123456789.+-*/()";

    if (validKeys.includes(key)) {
        append(key);
        highlightButton(key);
    }
    else if (key === "Enter") {
        event.preventDefault();
        calculate();
        highlightButton("=");
    }
    else if (key === "Backspace") {
        deleteLast();
        highlightButton("DEL");
    }
    else if (key === "Escape") {
        clearDisplay();
        highlightButton("C");
    }

    // Scientific shortcuts (only if mode is on)
    if (isScientificMode) {
        if (key === "s") { append("sin("); highlightButton("sin"); }
        if (key === "c") { append("cos("); highlightButton("cos"); }
        if (key === "t") { append("tan("); highlightButton("tan"); }
        if (key === "l") { append("log("); highlightButton("log"); }
        if (key === "p") { append("PI"); highlightButton("π"); }
    }
});

// Helper for highlighting buttons on keypress
function highlightButton(keyLabel) {
    const buttons = document.querySelectorAll("button");
    buttons.forEach(btn => {
        if (btn.innerText === keyLabel || (keyLabel === "DEL" && btn.innerText === "DEL") || (keyLabel === "C" && btn.innerText === "C")) {
            btn.classList.add("active");
            setTimeout(() => btn.classList.remove("active"), 150);
        }
    });
}
