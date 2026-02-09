// ============================================================
// JavaScript Practice – Loops & Functions (Intermediate)
// ============================================================
// Rules: No array methods allowed - only loops and functions
// ============================================================

console.log("=== JavaScript Loops & Functions Practice ===\n");

// ============================================================
// 1️⃣ Array Length
// ============================================================
// Goal: Count elements in an array WITHOUT using .length property
// Logic: Loop through array until undefined, increment counter

function arrayLength(arr) {
  let count = 0; // Initialize counter

  // Loop: keep going while arr[count] exists (not undefined)
  for (let i = 0; arr[i] !== undefined; i++) {
    count++; // Increment for each element found
  }

  return count;
}

// Test cases
console.log("--- Exercise 1: Array Length ---");
console.log(arrayLength([1, 2, 3, 4, 5])); // 5
console.log(arrayLength(["a", "b", "c"])); // 3
console.log(arrayLength([])); // 0
console.log(arrayLength([1])); // 1
console.log("");

// Alternative using while loop
function arrayLengthWhile(arr) {
  let count = 0;
  while (arr[count] !== undefined) {
    count++;
  }
  return count;
}

// ============================================================
// 2️⃣ Print Elements with Index
// ============================================================
// Goal: Display each element alongside its position (index)
// Logic: Loop through array and print "index: value"

function printElementsWithIndex(arr) {
  // Loop from 0 to end of array
  for (let i = 0; i < arr.length; i++) {
    console.log(`Index ${i}: ${arr[i]}`);
  }
}

// Test cases
console.log("--- Exercise 2: Print Elements with Index ---");
printElementsWithIndex(["apple", "banana", "cherry"]);
console.log("");
printElementsWithIndex([10, 20, 30, 40]);
console.log("");

// ============================================================
// 3️⃣ Sum of Numbers
// ============================================================
// Goal: Add all numbers in an array
// Logic: Start with 0, add each element one by one

function sumOfNumbers(arr) {
  let sum = 0; // Accumulator starts at 0

  // Loop through each number and add to sum
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i]; // Same as: sum = sum + arr[i]
  }

  return sum;
}

// Test cases
console.log("--- Exercise 3: Sum of Numbers ---");
console.log(sumOfNumbers([1, 2, 3, 4, 5])); // 15
console.log(sumOfNumbers([10, 20, 30])); // 60
console.log(sumOfNumbers([])); // 0
console.log(sumOfNumbers([-5, 5, 10])); // 10
console.log("");

// ============================================================
// 4️⃣ Find the Largest Number
// ============================================================
// Goal: Find the maximum value in an array
// Logic: Assume first element is largest, compare with rest

function findLargest(arr) {
  // Handle empty array
  if (arr.length === 0) {
    return undefined;
  }

  let largest = arr[0]; // Start by assuming first element is largest

  // Compare each element with current largest
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i]; // Update if we find a bigger number
    }
  }

  return largest;
}

// Test cases
console.log("--- Exercise 4: Find the Largest Number ---");
console.log(findLargest([3, 7, 2, 9, 1])); // 9
console.log(findLargest([100, 50, 200, 75])); // 200
console.log(findLargest([-5, -1, -10, -3])); // -1
console.log(findLargest([42])); // 42
console.log(findLargest([])); // undefined
console.log("");

// ============================================================
// 5️⃣ Reverse an Array
// ============================================================
// Goal: Create new array with elements in opposite order
// Logic: Start from end of original, add to new array

function reverseArray(arr) {
  let reversed = []; // New empty array to store result

  // Loop backwards through original array
  for (let i = arr.length - 1; i >= 0; i--) {
    reversed[reversed.length] = arr[i]; // Add to end of new array
    // Note: reversed.length gives us the next available index
  }

  return reversed;
}

// Test cases
console.log("--- Exercise 5: Reverse an Array ---");
console.log(reverseArray([1, 2, 3, 4, 5])); // [5, 4, 3, 2, 1]
console.log(reverseArray(["a", "b", "c"])); // ["c", "b", "a"]
console.log(reverseArray([42])); // [42]
console.log(reverseArray([])); // []
console.log("");

// Alternative approach: build reversed array differently
function reverseArrayAlt(arr) {
  let reversed = [];
  let index = 0;

  for (let i = arr.length - 1; i >= 0; i--) {
    reversed[index] = arr[i];
    index++;
  }

  return reversed;
}

// ============================================================
// 6️⃣ Count a Value
// ============================================================
// Goal: Count how many times a specific value appears in array
// Logic: Loop through, increment counter when match found

function countValue(arr, value) {
  let count = 0;

  // Check each element
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === value) {
      // Strict equality check
      count++;
    }
  }

  return count;
}

// Test cases
console.log("--- Exercise 6: Count a Value ---");
console.log(countValue([1, 2, 3, 2, 2, 4], 2)); // 3
console.log(countValue(["a", "b", "a", "c", "a"], "a")); // 3
console.log(countValue([5, 5, 5, 5], 5)); // 4
console.log(countValue([1, 2, 3], 9)); // 0
console.log(countValue([], "x")); // 0
console.log("");

// ============================================================
// 7️⃣ String Loop
// ============================================================
// Goal: Print each character of a string on separate line
// Logic: Strings work like arrays - can access by index

function printStringCharacters(str) {
  // Loop through each character using index
  for (let i = 0; i < str.length; i++) {
    console.log(str[i]); // Access character at position i
  }
}

// Test cases
console.log("--- Exercise 7: String Loop ---");
printStringCharacters("Hello");
console.log("");
printStringCharacters("JS");
console.log("");

// Bonus: Print with index
function printStringWithIndex(str) {
  for (let i = 0; i < str.length; i++) {
    console.log(`Character ${i}: ${str[i]}`);
  }
}

console.log("--- String with Index ---");
printStringWithIndex("Code");
console.log("");

// ============================================================
// 8️⃣ Pattern Printing
// ============================================================
// Goal: Print triangle pattern using asterisks
// Logic: Nested loop - outer for rows, inner for stars in each row

function printPattern(n) {
  // Outer loop: controls number of rows (1 to n)
  for (let row = 1; row <= n; row++) {
    let line = ""; // Build each line as a string

    // Inner loop: print 'row' number of stars
    for (let star = 1; star <= row; star++) {
      line += "*"; // Add one star
    }

    console.log(line); // Print the complete line
  }
}

// Test cases
console.log("--- Exercise 8: Pattern Printing ---");
console.log("Pattern n=4:");
printPattern(4);
console.log("");

console.log("Pattern n=6:");
printPattern(6);
console.log("");

console.log("Pattern n=1:");
printPattern(1);
console.log("");

// Step-by-step breakdown for n=4:
// row=1: star=1         → "*"
// row=2: star=1,2       → "**"
// row=3: star=1,2,3     → "***"
// row=4: star=1,2,3,4   → "****"

// ============================================================
// Bonus Exercises
// ============================================================

console.log("=== Bonus Exercises ===\n");

// Bonus 1: Using WHILE loops instead of FOR loops

function sumOfNumbersWhile(arr) {
  let sum = 0;
  let i = 0;

  while (i < arr.length) {
    sum += arr[i];
    i++;
  }

  return sum;
}

console.log("--- Bonus 1: Sum using WHILE loop ---");
console.log(sumOfNumbersWhile([1, 2, 3, 4, 5])); // 15
console.log("");

// Bonus 2: Find smallest number (reusing logic from largest)

function findSmallest(arr) {
  if (arr.length === 0) {
    return undefined;
  }

  let smallest = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < smallest) {
      smallest = arr[i];
    }
  }

  return smallest;
}

console.log("--- Bonus 2: Find Smallest Number ---");
console.log(findSmallest([3, 7, 2, 9, 1])); // 1
console.log(findSmallest([-5, -1, -10, -3])); // -10
console.log("");

// Bonus 3: Check if array contains value (returns boolean)

function arrayContains(arr, value) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === value) {
      return true; // Found it! Exit immediately
    }
  }
  return false; // Finished loop without finding it
}

console.log("--- Bonus 3: Array Contains Value ---");
console.log(arrayContains([1, 2, 3, 4], 3)); // true
console.log(arrayContains([1, 2, 3, 4], 9)); // false
console.log("");

// Bonus 4: Remove duplicates from array

function removeDuplicates(arr) {
  let unique = []; // Array to store unique values

  // Loop through original array
  for (let i = 0; i < arr.length; i++) {
    let isDuplicate = false;

    // Check if current element already exists in unique array
    for (let j = 0; j < unique.length; j++) {
      if (arr[i] === unique[j]) {
        isDuplicate = true;
        break; // No need to keep checking
      }
    }

    // Only add if not duplicate
    if (!isDuplicate) {
      unique[unique.length] = arr[i];
    }
  }

  return unique;
}

console.log("--- Bonus 4: Remove Duplicates ---");
console.log(removeDuplicates([1, 2, 2, 3, 3, 3, 4])); // [1, 2, 3, 4]
console.log(removeDuplicates(["a", "b", "a", "c"])); // ["a", "b", "c"]
console.log("");

// Bonus 5: Advanced pattern - inverted triangle

function printInvertedPattern(n) {
  for (let row = n; row >= 1; row--) {
    let line = "";
    for (let star = 1; star <= row; star++) {
      line += "*";
    }
    console.log(line);
  }
}

console.log("--- Bonus 5: Inverted Pattern n=4 ---");
printInvertedPattern(4);
// Output:
// ****
// ***
// **
// *
console.log("");

// Bonus 6: Count vowels in a string

function countVowels(str) {
  let count = 0;
  let vowels = "aeiouAEIOU"; // String containing all vowels

  for (let i = 0; i < str.length; i++) {
    // Check if current character is a vowel
    for (let j = 0; j < vowels.length; j++) {
      if (str[i] === vowels[j]) {
        count++;
        break; // Found it, no need to check other vowels
      }
    }
  }

  return count;
}

console.log("--- Bonus 6: Count Vowels ---");
console.log(countVowels("Hello World")); // 3 (e, o, o)
console.log(countVowels("JavaScript")); // 3 (a, a, i)
console.log("");

console.log("✅ All exercises completed!");
