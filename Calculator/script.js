const display = document.getElementById('display');

function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function removeLast() {
    display.value = display.value.slice(0, -1);
}

function calculateSquare() {
    if (display.value !== '') {
        let num = parseFloat(display.value);
        if (!isNaN(num)) {
            display.value = (num * num).toString();
        }
    }
}

function calculateResult() {
    try {
        let expression = display.value.replace(/%/g, '/100');
        let result = eval(expression);
        display.value = result !== undefined ? result : '';
    } catch {
        display.value = 'Error';
    }
}

var input = document.getElementById("resultValue");

function getValue(value) {
  input.disabled = true;
  input.value = input.value + value;
}

function clrAll() {
  input.value = "";
}

function square() {
  input.value = input.value * input.value;
}

function deleteChar() {
  input.value = input.value.slice(0, -1);
}

function equal() {
  input.value = eval(input.value);
}