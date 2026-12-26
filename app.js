const firstInput = document.getElementById("a");
const secondInput = document.getElementById("b");
const result = document.getElementById("result");
const operations = document.getElementById("operations");

function showMessage(message, isError = false) {
  result.textContent = message;
  result.classList.toggle("error", isError);
}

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
  return a / b;
}

operations.addEventListener("click", function (event) {
  const operation = event.target.dataset.op;

  if (!operation) {
    return;
  }

  const firstText = firstInput.value.trim();
  const secondText = secondInput.value.trim();

  if (firstText === "" || secondText === "") {
    showMessage("Please enter both numbers.", true);
    return;
  }

  const a = Number(firstText);
  const b = Number(secondText);

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    showMessage("Please enter valid numbers.", true);
    return;
  }

  if (operation === "/" && b === 0) {
    showMessage("Cannot divide by zero. Please enter a non-zero second number.", true);
    return;
  }

  let answer;

  switch (operation) {
    case "+":
      answer = add(a, b);
      break;
    case "-":
      answer = subtract(a, b);
      break;
    case "*":
      answer = multiply(a, b);
      break;
    case "/":
      answer = divide(a, b);
      break;
    default:
      showMessage("Please choose a valid operation.", true);
      return;
  }

  showMessage("Result: " + answer);
});
