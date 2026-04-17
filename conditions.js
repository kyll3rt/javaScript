let firstNumber = Number(prompt("What is the first number?"));
let secondNumber = Number(prompt("What is the second number?"));
let choice = prompt("Operation? +,-,*,/,%");

switch (choice) {
    case "+":
        console.log(firstNumber + secondNumber);
        break;
    case "-":
        console.log(firstNumber - secondNumber);
        break;
    case "*":
        console.log(firstNumber * firstNumber);
        break;
    case "/":
        if (secondNumber !== 0) {
            console.log(firstNumber / secondNumber);
        } else {
            console.log("Error choice");
        }
        break;
    case "%":
        if (secondNumber % 2 === 0) {
            console.log("Even number");
        } else {
            console.log("Odd number")
        }
        break;
    default:
        console.log("Error choice");
        break;
}