// Part 1: Variables, conditionals, and basic logic
let name = "Roddy";
let age = 21;

if(age >= 18){
    console.log(name + " is an adult.");
    document.getElementById("basic-output").textContent = name + " is an adult.";
} else {
    console.log(name + " is a minor.");
    document.getElementById("basic-output").textContent = name + " is a minor.";
}



// Part 2: Custom functions
function greet(userName){
    return "Hello, " + userName + "!";
}

function square(num){
    return num * num;
}

// Display results
document.getElementById("function-output").textContent = greet(name) + " The square of 5 is " + square(5) + ".";





// Part 3: Loops
let numbers = [1,2,3,4,5];
let sum = 0;

for(let i = 0; i < numbers.length; i++){
    sum += numbers[i];
}

// Using forEach
let list = "";
numbers.forEach(n => list += n + " ");

document.getElementById("loop-output").textContent = "Numbers: " + list + " | Sum: " + sum;





