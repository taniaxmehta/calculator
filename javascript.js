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

const add = function (num1, num2) {
  num1 = Number(num1);
  num2 = Number(num2);
  return num1 + num2;
};

const subtract = function (num1, num2) {
  return num1 - num2;
};

const multiply = function (num1, num2) {
  return num1 * num2;
};

const divide = function (num1, num2) {
  if (num2 === 0) return NaN;
  return num1 / num2;
};

const operate = function (operator, num1, num2, clicked) {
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
  console.log("in here", operator, num1, num2);
  return clicked;
};

btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.textContent === "C") {
      clicked = [];
      operatoridx = null;
      display.textContent = "\u00A0";
      return;
    }
    if (allNums.includes(btn.textContent) && setDisplay) {
      display.textContent += btn.textContent;
    } else if (allNums.includes(btn.textContent) && !setDisplay) {
      display.textContent = btn.textContent;
      setDisplay = true;
    }
    if (btn.textContent !== "=") clicked.push(btn.textContent);
    if (allOperators.includes(btn.textContent)) {
      operator = btn.textContent;
      console.log(clicked.length);
      operatoridx = clicked.length - 1;
      console.log({ operatoridx });
      setDisplay = false;
    }
    console.log({ operatoridx });
    if (btn.textContent === "=") {
      console.log(clicked);
      console.log({ operatoridx });
      num1 = clicked.slice(0, operatoridx).join("");
      num2 = clicked.slice(operatoridx + 1).join("");
      console.log({ operator, num1, num2 });
      clicked = operate(operator, num1, num2, clicked);
      console.log(clicked);
    }
  });
});
