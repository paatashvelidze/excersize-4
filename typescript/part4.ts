import * as readline from "readline";

const rl = readline.createInterface({
   input: process.stdin,
   output: process.stdout
});

let a: number;
let b: number;

rl.question("Please enter integer: ", (aInput) => {
    a = parseInt(aInput);
    rl.question("Please enter floa: ", (bInput) => {
        b = parseFloat(bInput);
        rl.question("select operation (+,-,*,/):", (operation) => {
            switch (operation) {
                case "+":
                    console.log(a + b);
                    break;
                case "-":
                    console.log(a - b);
                    break;
                case "*":
                    console.log(a * b);
                    break;
                case "/":
                    console.log(a / b);
                    break;
                default:
                    console.log("Unknown operation");
                    break;
            }
            rl.close();
        });
    });
});