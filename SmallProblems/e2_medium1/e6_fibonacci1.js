// Fibonacci Number Location By Length
// The Fibonacci series is a series of numbers (1, 1, 2, 3, 5, 8, 13, 21, ...) such that the first two numbers are 1 by definition, and each subsequent number is the sum of the two previous numbers. Fibonacci numbers often appear in mathematics and nature.

// Write a function that calculates and returns the index of the first Fibonacci number that has the number of digits specified by the argument. (The first Fibonacci number has an index of 1.)

// You may assume that the argument is always an integer greater than or equal to 2.

/* P
fibonacci series
  - 1st 2 numbers always 1 and 1
  - from that point rest of nums are the sum of the prev 2
E
1 1 2
1 2 3
2 3 5
D
input integers greater than 2 (num of digits)
output integer (idex where num of digits are achieved)

int
array with 3 elements

A
create array with last 3 nums of one digit [3, 5, 8]
create var idx = 6
while the length of the last item of the array does not match the digit provided keep doing the following
    1. arr = arr.slice(1);
    2. arr.push(arr[0] + arr[1]);
    3. idx += 1;

after digits are achieved return idx
C
 */

function findFibonacciIndexByLength(digits) {
  let arr = [3n, 5n, 8n];
  let idx = 6n;

  while (String(arr[2]).length < digits) {
    arr = arr.slice(1);
    arr.push(arr[0] + arr[1]);
    idx += 1n;
  }

  return idx;
}

console.log(findFibonacciIndexByLength(2n) === 7n);    // 1 1 2 3 5 8 13
console.log(findFibonacciIndexByLength(3n) === 12n);   // 1 1 2 3 5 8 13 21 34 55 89 144
console.log(findFibonacciIndexByLength(10n) === 45n);
console.log(findFibonacciIndexByLength(16n) === 74n);
console.log(findFibonacciIndexByLength(100n) === 476n);
console.log(findFibonacciIndexByLength(1000n) === 4782n);
console.log(findFibonacciIndexByLength(10000n) === 47847n);

// The last example may take a minute or so to run.

// LS solution

function findFibonacciIndexByLength(length) {
  let first = 1n;
  let second = 1n;
  let count = 2n;
  let fibonacci;

  do {
    fibonacci = first + second;
    count += 1n;
    first = second;
    second = fibonacci;
  } while (String(fibonacci).length < length);

  return count;
}