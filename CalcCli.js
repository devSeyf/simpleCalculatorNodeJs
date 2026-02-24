const args = process.argv.slice(2);
if (args.length !== 3) {
  console.log("Usage : node server [number] [operator] [number]");
  console.log("Example :node server 5 / 1");
  process.exit(1); // stop execution because arguments are invalid
}

const num1 = parseFloat(args[0]);
const operator = args[1];
const num2 = parseFloat(args[2]);

if (isNaN(num1) || isNaN(num2)) {
  console.log("Please provide valid numbers");
  process.exit(1);
}




let result;

if (operator === "+") {
  result = num1 + num2;

} else if (operator === "-") {
  result = num1 - num2;

} else if (operator === "*") {
  result = num1 * num2;

} else if (operator === "/") {

  if (num2 !== 0) {
    result = num1 / num2;
  } else {
    console.log("Cannot divide by zero");
    process.exit(1);
  }

} else {
  console.log("Unknown operator. Please use +, -, *, /");
  process.exit(1);
}
console.log(`${num1} ${operator} ${num2} = ${result}`);
