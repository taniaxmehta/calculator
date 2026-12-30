const allNums = "0123456789";
const allOperators = "+-/x";
let total;
let operatoridx;
let clicked = [];
let num1;
let num2;
let operator;
let setDisplay = true;

const btns = document.querySelectorAll("button");
const display = document.querySelector(".display");

const checkReplaceOperator = function (clicked, button) {
  console.log(clicked, button);
  if (allOperators.includes(clicked.at(-2))) {
    clicked.pop();
    clicked.pop();
    console.log(clicked);
    clicked.push(button);
    console.log(clicked);
  }
  return clicked;
};

const rounded = function (num) {
  return Number(Math.round(num + "e8") + "e-8");
};

const add = function (num1, num2) {
  num1 = Number(num1);
  num2 = Number(num2);
  return rounded(num1 + num2);
};

const subtract = function (num1, num2) {
  return rounded(num1 - num2);
};

const multiply = function (num1, num2) {
  return rounded(num1 * num2);
};

const divide = function (num1, num2) {
  if (num2 === 0) return NaN;
  return rounded(num1 / num2);
};

const operate = function (operator, num1, num2, clicked) {
  console.log({ operator }, { num1 }, { num2 }, { clicked });
  switch (operator) {
    case "+":
      total = add(num1, num2);
      break;
    case "-":
      total = subtract(num1, num2);
      break;
    case "x":
      total = multiply(num1, num2);
      break;
    case "/":
      total = divide(num1, num2);
      break;
  }
  display.textContent = total;
  clicked = [total];
  return clicked;
};

btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    let button = btn.textContent;
    if (button === "C") {
      clicked = [];
      operatoridx = null;
      display.textContent = "\u00A0";
      return;
    }
    if (allNums.includes(button) && setDisplay) {
      display.textContent += button;
    } else if (allNums.includes(button) && !setDisplay) {
      display.textContent = button;
      setDisplay = true;
    }
    if (button !== "=") clicked.push(button);
    if (allOperators.includes(button)) {
      clicked = checkReplaceOperator(clicked, button);
      operator = button;
      operatoridx = clicked.length - 1;
      setDisplay = false;
    }
    if (button === "=") {
      num1 = clicked.slice(0, operatoridx).join("");
      num2 = clicked.slice(operatoridx + 1).join("");
      clicked = operate(operator, num1, num2, clicked);
    }
  });
});
