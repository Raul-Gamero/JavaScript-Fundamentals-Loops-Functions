/**
 * 1️⃣ Array Length
 * Create a function that:
 * 
 * Receives an array
 * Returns the number of elements in the array
*/
function countElementsInArray(arr) {

    let counter = 0;
    let i = 0;

    while (i < arr.length) {
        counter++;
        i++;
    }
    return counter;
}

const htmlTags = ["html", "head", "meta", "title", "body", "header", "main", "footer"];
const primeNumbers = [2, 3, 5, 7, 11, 13, 17, 19, 23, 31];
console.log(countElementsInArray(htmlTags));
console.log(countElementsInArray(primeNumbers));

/**
 * /**
 * 2️⃣ Print Elements with Index
 * Create a function that:
 * 
 * Receives an array
 * Prints each element with its index
*/
function printElementsWithIndex(arr) {

    let i = 0;

    while (i < arr.length) {
        console.log(`${arr[i]}: ${i}`);
        i++;
    }
}
printElementsWithIndex(htmlTags);
printElementsWithIndex(primeNumbers);

/**
 * 3️⃣ Sum of Numbers
 * Create a function that:
 * 
 * Receives an array of numbers
 * Uses a loop to calculate the sum
 * Returns the result
*/
function sumElementsInArray(arr) {

    let counter = 0;
    let i = 0;

    while (i < arr.length) {
        counter += arr[i];
        i++;
    }
    return counter;
}
const fibonacciNumbers = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89];
console.log(sumElementsInArray(primeNumbers));
console.log(sumElementsInArray(fibonacciNumbers));

/**
 * 4️⃣ Find the Largest Number
 * Create a function that:
 * 
 * Receives an array of numbers
 * Finds and returns the largest number
*/
function findLargestNumber(arr) {

    let largest = arr[0];
    let i = 1;

    while (i < arr.length) {

        if (arr[i] > largest) {
            largest = arr[i];
        }
        i++;
    }
    return largest;
}
console.log(findLargestNumber(primeNumbers));
console.log(findLargestNumber(fibonacciNumbers));
console.log(findLargestNumber([-5, -2, -10]));

/**
 * 5️⃣ Reverse an Array
 * Create a function that:
 * 
 * Receives an array
 * Returns a new array in reverse order
 * Do not use array methods
*/
function reverseOrderArray(arr) {

    let reverse = [];
    let i = arr.length - 1;

    while (i >= 0) {
        reverse[reverse.length] = arr[i];
        i--;
    }
    return reverse;
}
console.log(reverseOrderArray(primeNumbers));
console.log(reverseOrderArray(fibonacciNumbers));
console.log(reverseOrderArray([-5, -2, -7, -10, -13]));
console.log(reverseOrderArray(htmlTags));

/**
 * 6️⃣ Count a Value
 * Create a function that:
 * 
 * Receives an array and a value
 * Counts how many times the value appears
 * Returns the count
*/
function countSameValues(arr, value) {

    let counter = 0;
    let i = 0;

    while (i < arr.length) {
        if (value === arr[i]) {
            counter++;
        }
        i++;
    }
    return counter;
}
const diferentValues = ["abc", null, 1, "abc", 2, "abc", null];
console.log(countSameValues(fibonacciNumbers, 1));
console.log(countSameValues(diferentValues, "abc"));
console.log(countSameValues(diferentValues, null));

/**
 * 7️⃣ String Loop
 * Create a function that:
 * 
 * Receives a string
 * Prints each character one by one using a loop
*/
function printEachChar(str) {

    let i = 0;

    while (i < str.length) {
        console.log(`${str[i]}`);
        i++;
    }
}
const myClass = "refugees code";
const dummyText = "Lorem ipsum dolor sit amet";
printEachChar(myClass);
printEachChar(dummyText);

/**
 * 8️⃣ Pattern Printing
 * Create a function that:
 * 
 * Receives a number n
 * Prints the following pattern:
 * For n = 4:
 * 
 * *
 * **
 * ***
 * ****
*/
function printPattern(num) {

    let pattern = '';

    for (let i = 0; i < num; i++) {
        pattern += '*';
        console.log(pattern);
    }
}
printPattern(7);
printPattern(5);
printPattern(3);