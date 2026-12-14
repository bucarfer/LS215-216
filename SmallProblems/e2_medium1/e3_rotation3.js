// Rotation Part 3
// Take the number 735291 and rotate it by one digit to the left, getting 352917.
//
// Next, keep the first digit fixed in place and rotate the remaining digits to get 329175. Keep the first two digits fixed in place and rotate again to get 321759. Keep the first three digits fixed in place and rotate again to get 321597. Finally, keep the first four digits fixed in place and rotate the final two digits to get 321579. The resulting number is called the maximum rotation of the original number.

// Write a function that takes an integer as an argument and returns the maximum rotation of that integer. You can (and probably should) use the rotateRightmostDigits function from the previous exercise.

/* P
1. shift first digit to end (1st prob function)
2. keep first digit fixed and rotate rest (2nd prob function)
3. keep firt 2 digits and rotate rest
4. First 3 digits fixed ...
5. FInally keep 4 first digits fixed and rotate last 2
E
D
input number
output max rotation number
A
str = change num to String
first apply rotate help function and covert back to number


after that establish n = str.length - 1
we do a for loop reducing n by one on each iteration (stop when n === 2 (last iteration))
  we call rotateRightmostDigits(nums, n) and replace the value of num

C
 */

function maxRotation(num) {
  let length = String(num).length;

  for (let n = length; n >= 2; n--) {
    num = rotateRightmostDigits(num, n);
  }

  return num;
}

function rotateRightmostDigits(nums, n) {
  let str = String(nums);

  let rotaPart = rotate(str.slice(-n));

  return Number(str.slice(0, str.length - n) + rotaPart);
}

function rotate(str) {
  return str.slice(1) + str[0];
}

console.log(maxRotation(735291));          // 321579
console.log(maxRotation(3));               // 3
console.log(maxRotation(35));              // 53
console.log(maxRotation(105));             // 15 -- the leading zero gets dropped
console.log(maxRotation(8703529146));      // 7321609845