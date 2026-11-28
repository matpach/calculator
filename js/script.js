// Funciones matemáticas básicas
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    return "Error";
  }
  return a / b;
}

// Función operate
function operate(operator, a, b) {
  a = parseFloat(a);
  b = parseFloat(b);

  switch (operator) {
    case "+":
      return add(a, b);
    case "-":
      return subtract(a, b);
    case "*":
      return multiply(a, b);
    case "/":
      return divide(a, b);
    default:
      return null;
  }
}

// Variables de estado
let currentInput = "";
let previousInput = "";
let currentOperator = null;
let shouldResetDisplay = false;

// Referencias al DOM
const display = document.querySelector(".display");
const digitButtons = document.querySelectorAll(".digit");
const operatorButtons = document.querySelectorAll(".operator");
const equalsButton = document.querySelector(".equals");
const clearButton = document.querySelector(".clear");

// Función para actualizar el display
function updateDisplay(value) {
  display.textContent = value;
}

// Event listeners para dígitos
digitButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const digit = button.textContent;

    if (shouldResetDisplay) {
      currentInput = digit;
      shouldResetDisplay = false;
    } else {
      currentInput += digit;
    }

    updateDisplay(currentInput);
  });
});

// Event listeners para operadores
operatorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const operator = button.textContent;

    // Si ya hay un operador pendiente y un número ingresado, calcular primero
    if (currentOperator !== null && currentInput !== "") {
      const result = operate(currentOperator, previousInput, currentInput);
      if (result === "Error") {
        updateDisplay("Error: ÷0");
        previousInput = "";
        currentInput = "";
        currentOperator = null;
        shouldResetDisplay = true;
        return;
      }
      const roundedResult = Math.round(result * 100000000) / 100000000;
      updateDisplay(roundedResult);
      previousInput = roundedResult;
      currentInput = "";
    } else if (currentInput !== "") {
      previousInput = currentInput;
      currentInput = "";
    }

    currentOperator = operator;
    shouldResetDisplay = false;
  });
});

// Event listener para igual
equalsButton.addEventListener("click", () => {
  if (currentOperator === null || currentInput === "") {
    return;
  }

  const result = operate(currentOperator, previousInput, currentInput);

  if (result === "Error") {
    updateDisplay("Error: ÷0");
    currentInput = "";
    previousInput = "";
    currentOperator = null;
    shouldResetDisplay = true;
    return;
  }

  const roundedResult = Math.round(result * 100000000) / 100000000;
  updateDisplay(roundedResult);

  previousInput = roundedResult;
  currentInput = "";
  currentOperator = null;
  shouldResetDisplay = true;
});

// Event listener para clear
clearButton.addEventListener("click", () => {
  currentInput = "";
  previousInput = "";
  currentOperator = null;
  shouldResetDisplay = false;
  updateDisplay("0");
});