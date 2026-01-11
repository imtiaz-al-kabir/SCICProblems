/* Problem 1: Reverse a String
Write a function that takes a string and returns it reversed.

Example:

Input: "hello"
Output: "olleh"*/

const revStr = (s) => {
  return s.split("").reverse().join("");
};

const result = revStr("hello");
console.log(result);

/*  Problem 2: Count Vowels in a String
Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

Example:

Input: "programming"
Output: 3  */

const vowelCount = (s) => {
  const vowels = "aeiouAEIOU";
  let count = 0;
  for (let i = 0; i < s.length; i++) {
    if (vowels.includes(s[i])) {
      count++;
    }
  }
  return count;
};
const resultV = vowelCount("programming");
console.log(resultV);
/*  Problem 3: Check for Palindrome
Write a function that checks if a string is a palindrome (reads the same forward and backward).

Example:

Input: "madam"
Output: true
Input: "hello"
Output: false */
const checkPalindrome = (str) => {
  const reversedStr = str.split("").reverse().join("");
  return str === reversedStr;
};
const resultP = checkPalindrome("madam");
console.log(resultP);

/* Problem 4: Find the Maximum Number
Write a function that takes an array of numbers and returns the largest number.

Example:

Input: [5, 1, 9, 3]
Output: 9  */

const findMaxNum = (arr) => {
  return Math.max(...arr);
};
const maxNumResult = findMaxNum([5, 1, 9, 3]);
console.log(maxNumResult);

// Problem 5: Remove Duplicates from an Array
// Write a function that removes duplicate values from an array.

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]
const removeDuplicate = (arr) => {
  return [...new Set(arr)];
};
const uniqueArray = removeDuplicate([1, 2, 2, 3, 4, 4]);
console.log(uniqueArray);

// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.

// Example:

// Input: [1, 2, 3, 4]
// Output: 10

const sumArray = (arr) => {
  return arr.reduce((acc, curr) => acc + curr, 0);
};
const sum = sumArray([1, 2, 3, 4]);
console.log(sum);

/*  Problem 7: Find Even Numbers in an Array
Write a function that returns all even numbers from a given array.

Example:

Input: [1, 2, 3, 4, 5, 6]
Output: [2, 4, 6] */

const findEvenNumbers = (arr) => {
  return arr.filter((num) => num % 2 === 0);
};
const evenNumbers = findEvenNumbers([1, 2, 3, 4, 5, 6]);
console.log(evenNumbers);

/*  Problem 8: Capitalize First Letter of Each Word
Write a function that capitalizes the first letter of each word in a string.

Example:

Input: "hello world"
Output: "Hello World" */

const capitalizeFirstLetter = (str) => {
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};
const capitalized = capitalizeFirstLetter("hello world");
console.log(capitalized);
/*  Problem 9: Find the Factorial of a Number
Write a function that calculates the factorial of a number using a loop.

Example:

Input: 5
Output: 120 */

const factorial = (num) => {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
};
const factorialResult = factorial(5);
console.log(factorialResult);

/* Problem 10: PingPong Challenge
Write a function that prints numbers from 1 to 20.

Example:

For multiples of 3, print "Ping"
For multiples of 5, print "Pong"
For multiples of both 3 and 5, print "PingPong"
If the number is not a multiple of 3 or 5, print the number itself
Example Output:

1, 2, Ping, 4, Pong, Ping, 7, 8, Ping, Pong, 11, Ping, 13, 14, PingPong, 16 …..  */

const pingPong = () => {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
};
pingPong();
