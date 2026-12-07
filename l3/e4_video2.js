// The Luhn formula is a simple checksum formula used to validate a variety of identification numbers, such as credit card numbers and Canadian Social Insurance Numbers.

// The formula verifies a number against its included check digit, which is usually appended to a partial number to generate the full number. This number must pass the following test:

// Counting from the rightmost digit and moving left, double the value of every second digit
// For any digit that thus become 10 or more, subtract 9 from the result
// 1111 becomes 2121
// 8763 becomes 7733 (from 2 x 6 = 12 -> 12 - 9 = 3 and 2 x 8 = 16 -> 16 - 9 = 7)
// Add all these digits together
// 1111 becomes 2121 sums as 2 + 1 + 2 + 1 to give a checksum of 6
// 8763 becomes 7733, and 7 + 7 + 3 + 3 is 20
// If the total (the checksum) ends in 0 (put another way, if the total modulo 10 is congruent to 0), then the number is valid according to the Luhn Formula; else it is not valid. Thus, 1111 is not valid (as shown above, it comes out to 6), while 8763 is valid (as shown above, it comes out to 20).

// Write a program that, given a number in string format, check if it is valid per the Luhn formula. This should treat, for example, "2323 2005 7766 3554" as valid. You can ignore all non-numeric characters in the input string.

// P
// checksum formula for validation
//   checks the number against the check digit
//     1. count form right > value * 2 of every second digit
//     2. any digit above 10 > substract 9 to keep it one digit
//     3. checksum of all new digits
//     4. if total % 10 === 0 >> valid number
//   ignore all non-numeric chars in the string
// E
console.log(numValidationLuhn('1111') === false);
console.log(numValidationLuhn('8763') === true);
console.log(numValidationLuhn('87.63ab*') === true);
console.log(numValidationLuhn('2323 2005 7766 3554') === true);
// D
// input: string
// output: boolean
// A
  // 1.filter only numeric numbers (replace)
  // 2.conver to array (split)
  // 3.double even digits > if greater than 10 > digit minus 9 (map)
  // 4.sum of all nums with (reduce)

  // If result % 10 === 0; return true
  //   else >> false

// C
function numValidationLuhn(str) {
  let sumNum = str
    .replace(/\D/g, '')
    .split('')
    .reverse() //important to reverse the string
    .map((num, idx) => (idx % 2 === 1)? num * 2: num * 1)
    .map(num => num > 9? num - 9: num)
    .reduce((acc, num) => acc + num, 0);

    return sumNum % 10 === 0;  // biggest update
}

// LS alternative

function numValidationLuhn(str) {
  let sumNum = str
    .replace(/\D/g, '')
    .split('')
    .reverse()
    .map(Number)
    .map((num, idx) => {
      if (idx % 2 === 1) {
        num *= 2;

        if (num >= 10) {
          num -= 9;
        }
      }

      return num;
    })
    .reduce((sum, num) => sum + num, 0);

  return sumNum % 10 === 0;
}