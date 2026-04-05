const display = document.getElementById("display");

function append(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function func(type) {
    let val = parseFloat(display.value);

    if (isNaN(val)) return;

    switch(type) {
        case "sin":
            display.value = Math.sin(toRadians(val));
            break;
        case "cos":
            display.value = Math.cos(toRadians(val));
            break;
        case "tan":
            display.value = Math.tan(toRadians(val));
            break;
        case "ln":
            display.value = Math.log(val);
            break;
        case "log":
            display.value = Math.log10(val);
            break;
    }
}

function toRadians(deg) {
    return deg * (Math.PI / 180);
}

function calculate() {
    try {
        let exp = display.value;

        exp = exp.replace(/√/g, "Math.sqrt");
        exp = exp.replace(/\^/g, "**");

        display.value = eval(exp);
    } catch {
        display.value = "Error";
    }
}
