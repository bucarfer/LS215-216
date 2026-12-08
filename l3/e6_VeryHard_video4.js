/* Problem Description
You are given a list of numbers in a "short-hand" range where only the significant part of the next number is written because we know the numbers are always increasing (ex. "1, 3, 7, 2, 4, 1" represents [1, 3, 7, 12, 14, 21]). Some people use different separators for their ranges (ex. "1-3, 1-2", "1:3, 1:2", "1..3, 1..2" represent the same numbers [1, 2, 3, 11, 12]). Range limits are always inclusive.

Your job is to return a list of complete numbers.

The possible separators are: ["-", ":", ".."]

"1, 3, 7, 2, 4, 1" --> 1, 3, 7, 12, 14, 21
"1-3, 1-2" --> 1, 2, 3, 11, 12
"1:5:2" --> 1, 2, 3, 4, 5, 6, ... 12
"104-2" --> 104, 105, ... 112
"104-02" --> 104, 105, ... 202
"545, 64:11" --> 545, 564, 565, .. 611

P
strings of list of numbers

rules
  1. list increasing >> shorthand
  2. separators for ranges ["-", ":", ".."]
  3. separators for numbers (',)
  4. list o numbers include smallest amount of digits to determine next number
      (based on previous numbers)
      1. next number needs to be greater than previous number
      2. needs to end in the digits provided
E */
console.log(completeNum("1, 3, 7, 2, 4, 1") === [1, 3, 7, 12, 14, 21]);
console.log(completeNum("1-3, 1-2") === [1, 2, 3, 11, 12]);
console.log(completeNum("1:5:2") === [1, 2, 3, 4, 5, 6, ... 12]);
console.log(completeNum("104-2") === [104, 105, ... 112]);
console.log(completeNum("104-02") === [104, 105, ... 202]);
console.log(completeNum("545, 64:11") === [545, 564, 565, .. 611]);
/*D
input: string (with list of numbers separated by commas or separators)
output: array if numbers
A
stronger high-level algorithm would be:

1. Convert input into tokens:
   numbers and separators

   "1-3, 1-2" -> ["1", "-", "3", ",", "1", "-", "2"]

2. Walk through tokens left to right.
   Whenever token is a number:
     convert it to the real complete number using previous complete number
     update previous complete number

   ["1", "-", "3", ",", "1", "-", "2"]
   becomes
   [1, "-", 3, ",", 11, "-", 12]

3. Expand ranges.
   [1, "-", 3, ",", 11, "-", 12]
   becomes
   [1, 2, 3, 11, 12]

LONGER algorithm with mistakes previously developed

const SEPARATOR = ["-", ":", ".."]

transform the ranges into individual numbers

create a new array with first element
check by index
  if the next num is smaller
    > we apply shortnum
    > we get the result and add it to the new array
  else
    > add it to the new array
we keep moving until the end and return the new array

shortnum (prevNum, endNextNum)
  nextNum = prevNum + 1;
  start a while true loop
    if (String(nextNum).endsWith(String(endNextNUm))) {
      return nextNum;}
    else we add one to nexNum

separator(str)
  separate numbers by separator
      create final new array
      iterate number by number
        if second number is less than 1st >
            apply shortnum function
            replace second number with real next number (long version)

        After this 2nd element is always greater than 1st
            add elements one by one to `final new array` until reaching 2nd

      return new array


createArr(str)
  separate string by commas
  iterate strings of new array
    create new array

    if string include a separator
      apply separator function
        concatenate array separator to new array

    else:
      add string to new array

  return new array
C
*/

function completeNum(str) {
}
// function fillNumList(str) {
//   const array  = convertInputIntoArray(str);
//   const values = replaceNumsByRealValue(array);
//   const result = convertRangeIntoNumberSequence(values);

//   return result;
// }

// function convertInputIntoArray(str) {
//   const string = standardizeRangeDelimiters(str);
//   return splitString(string);
// }

// function standardizeRangeDelimiters(str) {
//   return str.replace(/(\.\.|:)/g, '-');
// }

// function splitString(str) {
//   return str.split(',')
//             .flatMap(elem => elem.trim().match(/\d+|-/g))
// }

// function replaceNumsByRealValue(arr) {
//   let previousNum = Number(arr[0]);
//   let previousDigits;
//   let currentNum;
//   let numLength;

//   return arr.map((numStr, idx) => {
//     if (numStr === '-') return numStr;

//     numLength   = numStr.length;
//     currentNum  = Number(numStr);
//     previousDigits = Number(String(previousNum).slice(-numLength));

//     let replacedNum = previousNum - previousDigits + currentNum;

//     if (
//       currentNum < previousDigits
//       || (currentNum === previousDigits && idx !== 0)
//     ) {
//       replacedNum += 10**numLength;
//     }

//     previousNum = replacedNum;
//     return replacedNum;
//   });
// }

// function convertRangeIntoNumberSequence(arr) {
//   let sequence = [];

//   arr.forEach((num, idx) => {
//     if (num === '-') return;

//     if (arr[idx + 1] !== '-') {
//       sequence.push(num);
//     } else {
//       let endNum = arr[idx + 2];
//       sequence = [...sequence, ...createNumberSequence(num, endNum)]
//     }
//   });

//   return sequence;
// }

// function createNumberSequence(start, end) {
//   const sequence = [];
//   for (let num = start; num < end; num += 1) {
//     sequence.push(num);
//   }

//   return sequence;
// }