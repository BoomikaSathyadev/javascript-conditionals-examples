// 1. Checking if a number is greater than another number :
console.log("=== 1 ===");
let num1 = 10;
let num2 = 15;
if (num1 > num2) {
    console.log(num1 + " is greater than " + num2);
} else {
    console.log(num2 + " is greater than " + num1);
}

// 2. Checking if a string is equal to another string :
console.log("\n=== 2 ===");
let username = "Boomika";
let anotherUsername = "Boomika";
if (username == anotherUsername) {
    console.log("Username already exist! Pick another username.");
} else {
    console.log("Accepted!");
}

// 3. Checking if a variable is a number or not :
console.log("\n=== 3 ===");
let score = "44";
if (typeof score === 'number'){
    console.log("The score is a number."); 
} else {
    console.log("The score is not a number.");
}

// 4. Checking if a boolean value is true or false :
console.log("\n=== 4 ===");
let isFoodReady = false;
if (isFoodReady) {
    console.log("Food is ready!");
} else {
    console.log("Food is not ready!");
}

// 5. Checking if an array is empty or not :
console.log("\n=== 5 ===");
let items = ["item1"];
console.log(items.length);
if (items.length === 0) {
    console.log("The array is empty.");
} else {
    console.log("The array is not empty.");
}