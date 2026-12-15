// Lettercase Percentage Ratio
// Write a function that takes a string and returns an object containing the following three properties:

// the percentage of characters in the string that are lowercase letters
// the percentage of characters that are uppercase letters
// the percentage of characters that are neither
// You may assume that the string will always contain at least one character.

/* P

E
D
I string
O object with Percentages
    1. lowercase
    2. uppercase
    3. neither

A
create 3 var for lower, upper, and neither
total = string.length
obj = {}

iterate over string
  if char lower > add 1 to lower
  else if char upper > add 1 to upper
  else add 1 to either

obj[lowercase] = 100 * lower / total;
same with upper and neither ...

return obj;
C
*/

function letterPercentages(str) {
  let lower = 0;
  let upper = 0;
  let neither = 0;
  let total = str.length;

  let obj = {};

  for (let char of str) {
    if (/[a-z]/.test(char)) {
      lower += 1;
    } else if (/[A-Z]/.test(char)) {
      upper += 1;
    } else {
      neither += 1;
    }
  }

  obj['lowercase'] = (100 * lower / total).toFixed(2);
  obj['uppercase'] = (100 * upper / total).toFixed(2);
  obj['neither'] = (100 * neither / total).toFixed(2);

  return obj;
}

console.log(letterPercentages('abCdef 123'));
// { lowercase: "50.00", uppercase: "10.00", neither: "40.00" }

console.log(letterPercentages('AbCd +Ef'));
// { lowercase: "37.50", uppercase: "37.50", neither: "25.00" }

console.log(letterPercentages('123'));
// { lowercase: "0.00", uppercase: "0.00", neither: "100.00" }

// LS solution

function letterPercentages(string) {
  const count = string.length;
  return {
    lowercase: (((string.match(/[a-z]/g) || []).length / count) * 100).toFixed(2),
    uppercase: (((string.match(/[A-Z]/g) || []).length / count) * 100).toFixed(2),
    neither: (((string.match(/[^a-z]/gi) || []).length / count) * 100).toFixed(2),
  };
}