// P
// remove characters that are not digits

// rules
//     1. less than 10 digits > bad num
//     2. 10 digits > good number
//     3. 11 digits
//         > 1st is 1 > remove 1 and good
//         > 1st not 1 > bad number
//     4. more than 11 > bad num

//     - for bad nums return string of 10 0s.
// E
console.log(cleanNumber('1234567890') === '1234567890');
console.log(cleanNumber('12 3-45*67/89aa0') === '1234567890');
console.log(cleanNumber('234567890') === '0000000000');
console.log(cleanNumber('12345678901') === '2345678901');
console.log(cleanNumber('22345678901') === '0000000000');
console.log(cleanNumber('aa2345678901') === '2345678901');
console.log(cleanNumber('2234567890144') === '0000000000');
//  D
//   input - string of dif characters
//   output
//     - good number cleaned (only 10 digits)
//     - bad number > (10 digits)
// //  A
//   iterate over characters and add to new string only if digit
//   check new string length
//     if less than 10 or more than 11 - replace with 0000000000
//     if 11 - check first digit
//       -1 good > remove first digit (slice (1))
//       -rest bad > replace with 0000000000
//     if 10 good

  // return number
//  C

function cleanNumber(str) {
  let cleanNum = '';

  for (let char of str) {
    if (/[0-9]/.test(char)) {
      cleanNum += char;
    }
  }

  if (cleanNum.length < 10 || cleanNum.length > 11) {
    cleanNum = '0000000000';
  } else if (cleanNum.length === 11) {
    if (cleanNum[0] === '1') {
      cleanNum = cleanNum.slice(1);
    } else {
      cleanNum = '0000000000';
    }
  }

  return cleanNum;
}
