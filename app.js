// Exercise 1 -- Array Length
function arrayLength(arr) {
  return arr.length;
}

// Exercise 2 -- Print Elements with Index
function printElementsWithIndex(arr) {
  for (let i = 0; i < arr.length; i++) {
    console.log(arr[i] + " " + i);
  }
}

// Exercise 3 -- Sum of Numbers
function sum(arr) {
  let totalSum = 0;
  for (let i = 0; i < arr.length; i++) {
    totalSum = totalSum + arr[i];
  }
  return totalSum;
}

// Exercise 4 -- Find the Largest Number
function largestNumber(arr) {
  let maxValue = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > maxValue) {
      maxValue = arr[i];
    }
  }
  return maxValue;
}

// Exercise 5 -- Reverse an Array
function reverseArr(arr) {
  let newArr = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    newArr.push(arr[i]);
  }
  return newArr;
}

// Exercise 6 -- Count a Value
function valueCount(arr, value) {
  let valueAppear = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === value) {
      valueAppear++;
    }
  }
  return valueAppear;
}

// Exercise 7 -- String Loop
function stringLoop(string) {
  for (let i = 0; i < string.length; i++) {
    console.log(string[i]);
  }
}

// Exercise 8 -- Pattern Printing
function patterPring(n) {
  for (i = 0; i < n; i++) {
    let pattern = "";
    for (j = 0; j < i; j++) {
      pattern += "*";
    }
  }
}
