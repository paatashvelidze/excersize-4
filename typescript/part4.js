"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline");
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
var a;
var b;
rl.question("Please enter integer: ", function (aInput) {
    a = parseInt(aInput);
    rl.question("Please enter floa: ", function (bInput) {
        b = parseFloat(bInput);
        rl.question("select operation (+,-,*,/):", function (operation) {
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
