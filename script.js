function greet(name) {
    return "Hello " + name;
}

let message = greet("Amaan");
console.log(message);


function addNumbers(num1, num2) {
    return num1 + num2;
}

let sum = addNumbers(5, 3);
console.log(sum);


let x = 10;

function changeValue() {
    let x = 20;
    console.log("Inside function", x);
}

changeValue();
console.log("Outside function", x);


function outerFunction() {
    let count = 0;

    return function() {
        count++;
        console.log("Count is:", count);
    }
}

let counter = outerFunction();
counter();
counter();
counter();