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