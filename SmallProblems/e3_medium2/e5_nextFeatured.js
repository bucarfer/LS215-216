// Next Featured Number Higher than a Given Value
// A featured number (something unique to this exercise) is an odd number that is a multiple of 7, with all of its digits occurring exactly once each. For example, 49 is a featured number, but 98 is not (it is not odd), 97 is not (it is not a multiple of 7), and 133 is not (the digit 3 appears twice).

// Write a function that takes an integer as an argument and returns the next featured number greater than the integer. Issue an error message if there is no next featured number.

// NOTE: The largest possible featured number is 9876543201.

/* P
featured number
  -odd number
  -multiple of 7
  -unique digits
E
D
input - number
output
  -next featured number
  -ErrorMessage "There is no possible number that fulfills those requirements."
A
if num is >= 9876543201
  return ErrorMessage("There is no possible number that fulfills those requirements.")

start with num + 1 (since we are looking for the next featured)

while these three conditions are not true
  -odd number
  -multiple of 7
  -unique digits

  keep addding 1 to number provided

return number
C
*/

function featured(num) {
  const MAX_FEATURED = 9876543201;

  if (num >= MAX_FEATURED) {
    return "There is no possible number that fulfills those requirements.";
  }

  num += 1;

  while (
    num % 2 === 0 ||
    num % 7 !== 0 ||
    String(num).length !== new Set(String(num)).size
  ) {
    num += 1;
  }

  return num;
}


console.log(featured(12));           // 21
console.log(featured(20));           // 21
console.log(featured(21));           // 35
console.log(featured(997));          // 1029
console.log(featured(1029));         // 1043
console.log(featured(999999));       // 1023547
console.log(featured(999999987));    // 1023456987
console.log(featured(9876543186));   // 9876543201
console.log(featured(9876543200));   // 9876543201
console.log(featured(9876543201));   // "There is no possible number that fulfills those requirements."

// LS solution

function hasUniqueDigits(num) {
  let digits = String(num);
  return digits.length === new Set(digits).size;
}

function isFeatured(num) {
  return num % 2 === 1 && num % 7 === 0 && hasUniqueDigits(num);
}