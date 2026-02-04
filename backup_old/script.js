const display = document.getElementById("display");

function append(value) {
    if (display.innerText === "0" || display.innerText === "Error") {
        display.innerText = value;
    } else {
        display.innerText += value;
    }
}

function clearDisplay() {
    display.innerText = "0";
}

function deleteLast() {
    display.innerText = display.innerText.slice(0, -1) || "0";
}

function calculate() {
    try {
        display.innerText = eval(display.innerText);
    } catch {
        display.innerText = "Error";
    }
}

/* 🔥 KEYBOARD SUPPORT 🔥 */
document.addEventListener("keydown", function (event) {
    const key = event.key;

    if (!isNaN(key)) append(key);

    if (["+", "-", "*", "/", ".", "(", ")"].includes(key)) {
        append(key);
    }

    if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    if (key === "Backspace") deleteLast();

    if (key === "Escape") clearDisplay();
});
