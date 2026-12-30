const allNums = "0123456789";
const allOperators = "+-/x";
let total;
let operatoridx;
let clicked = [];
let num1;
let num2;
let operator;
let setDisplay = true;
let expression = {
  num1: null,
  operator: null,
  num2: null,
};
console.log(expression);
let lastSet = null;

const btns = document.querySelectorAll("button");
const display = document.querySelector(".display");

let setAll = (obj, val) => Object.keys(obj).forEach((k) => (obj[k] = val));
let setNull = (obj) => setAll(obj, null);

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

const operate = function (expression, newOperator = undefined) {
  switch (expression["operator"]) {
    case "+":
      total = add(expression["num1"], expression["num2"]);
      break;
    case "-":
      total = subtract(expression["num1"], expression["num2"]);
      break;
    case "x":
      total = multiply(expression["num1"], expression["num2"]);
      break;
    case "/":
      total = divide(expression["num1"], expression["num2"]);
      break;
  }
  display.textContent = total;
  expression["num1"] = total;
  expression["num2"] = null;
  newOperator
    ? (expression["operator"] = newOperator)
    : (expression["operator"] = null);
  lastSet = "total";
  return;
};

btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    let button = btn.textContent;

    //possibilities if user enters an operator
    if (allOperators.includes(button)) {
      console.log("inside operator set", lastSet);
      if (expression["operator"] === null) {
        console.log("operator is null");
        expression["operator"] = button;
        lastSet = "operator";
        console.log(expression);
      }
      if (lastSet === "operator") {
        expression["operator"] = button;
        lastSet = "operator";
      } else {
        operate(expression, button);
        lastSet = "operator";
        return;
      }
      console.log(expression);
    }

    //possibilities if user enters a number
    if (allNums.includes(button)) {
      if (expression["operator"] === null) {
        console.log("operator is null");
        console.log(lastSet);
        if (expression["num1"] !== null) {
          if (lastSet === "total") {
            expression["num1"] = button;
            display.textContent = expression["num1"];
            lastSet = "number";
            console.log(expression);
            return;
          }
          expression["num1"] += button;
          display.textContent = expression["num1"];

          lastSet = "number";
        } else {
          expression["num1"] = button;
          display.textContent = expression["num1"];

          lastSet = "number";
        }
      } else {
        if (expression["num2"] !== null) {
          expression["num2"] += button;
          display.textContent = expression["num2"];

          lastSet = "number";
        } else {
          expression["num2"] = button;
          display.textContent = expression["num2"];

          lastSet = "number";
        }
      }
    }

    //possibilities if user enters =
    if (button === "=") {
      operate(expression);
    }

    if (button === "C") {
      setNull(expression);
    }

    if (button === ".") {
      if (lastSet === "decimal") return;
      if (expression["operator"] === null) {
        expression["num1"]
          ? (expression["num1"] += button)
          : (expression["num1"] = "0.");
        lastSet = "decimal";
      } else {
        expression["num2"]
          ? (expression["num2"] += button)
          : (expression["num2"] = "0.");
        lastSet = "decimal";
      }
    }
    if (button === "←") {
      console.log("hi");
      if (expression["operator"] === null) {
        if (expression["num1"].length > 1) {
          expression["num1"] = expression["num1"].slice(
            0,
            expression["num1"].length - 1,
          );
          display.textContent = expression["num1"];
        } else {
          expression["num1"] = null;
          display.textContent = "\u00A0";
        }
        lastSet = "number";
      } else {
        if (expression["num2"].length > 1) {
          expression["num2"] = expression["num2"].slice(
            0,
            expression["num2"].length - 1,
          );
          display.textContent = expression["num2"];
        } else {
          expression["num2"] = null;
          display.textContent = "\u00A0";
        }
        lastSet = "number";
      }
    }
    console.log(expression);
  });
});
