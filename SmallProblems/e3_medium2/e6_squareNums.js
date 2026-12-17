// Sum Square - Square Sum
// Write a function that computes the difference between the square of the sum of the first n positive integers and the sum of the squares of the first n positive integers.

/* P
 (sum(sequence num))**2 - (square of each sequence num)sum
E
D
I num
O num
  if num is 1 or less return 0
A
if num is 1 or less return 0

obtain array with all sequence num starting from 0 until number provided

perform operations with nums
C
*/

function sumSquareDifference(num) {
  if (num <= 1) {
    return 0;
  }

  let arr = [];
  for (let idx = 1; idx <= num; idx++) {
    arr.push(idx);
  }

  let squareOfSum = Math.pow(arr.reduce((acc, num) => acc + num, 0), 2);
  let sumOfSquares = arr.map(num => Math.pow(num, 2)).reduce((acc, num) => acc + num, 0);
  return squareOfSum - sumOfSquares;
}

console.log(sumSquareDifference(3));      // 22 --> (1 + 2 + 3)**2 - (1**2 + 2**2 + 3**2)
console.log(sumSquareDifference(10));     // 2640
console.log(sumSquareDifference(1));      // 0
console.log(sumSquareDifference(100));    // 25164150

// LS solution a bit clearer

function sumSquareDifference(n) {
  let sum = 0;
  let sumOfSquares = 0;

  for (let i = 1; i <= n; i += 1) {
    sum += i;
    sumOfSquares += i ** 2;
  }

  return sum ** 2 - sumOfSquares;
}