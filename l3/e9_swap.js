// Write a function called swap that takes a string as an argument, and returns a new string, where the alphabetic characters have taken the place of the numeric characters, and vice versa.

/* P
function called swap
  1. alpha char takes place of number in string
  2. number takes place of char in string
  3. If we run out of char or numbers > character does not change
  4. characters can be upper or lowercase
  5. non alphabetic characters remain the same

After rereading the exercise, since the swap is based on the appearance in the string, we have to filter alpha and numeric in two different arrays

the array with longest values, will have some values that do not change

empty word will return an empty word
E*/
console.log(swap("1a2b3c") === "a1b2c3"); // true
console.log(swap("abcd123") === "123dabc"); // true
console.log(swap("1A2b3C") === "A1b2C3"); // true
console.log(swap("12a") === "a21"); // true
console.log(swap("1") === "1"); // true
console.log(swap("ab1CD23") === "12a3DbC"); // true
console.log(swap("1Z2b3a") === "Z1b2a3");
// edgecases
console.log(swap("") === ""); // true
console.log(swap("123-4a#b$") === "ab3-41#2$"); // true
/*
D
input: string
output: new string
A
create arrAlpha with only alpha characters using filter
create arrNum with only num characters using filter
create new word > starting empty string

iterate over string.
  1. if alpha >
    if (arrNUm.lngth === 0)
      add unchanged char
    else
      add first item from arrNum to newWord
      remove that item
  2. else if number >
    if (arrAlpha.lngth === 0)
      add unchanged char
    else
          add first item from arrChar to newWord
          remove that item
  3. else (non alphanumeric)
    add unchanged char

return new word;
C  */

function swap(str) {
  let arr = str.split('');
  let arrAlpha = arr.filter(char => /[a-zA-Z]/.test(char));
  let arrNum = arr.filter(char => /\d/.test(char));
  let newWord = '';

  for (let char of str) {
    if (/[a-zA-Z]/.test(char)) {
      if (arrNum.length === 0) {
        newWord += char;
      } else {
        newWord += arrNum[0];
        arrNum = arrNum.slice(1);
      }
    } else if (/\d/.test(char)) {
      if (arrAlpha.length === 0) {
        newWord += char;
      } else {
        newWord += arrAlpha[0];
        arrAlpha = arrAlpha.slice(1);
      }
    } else {
      newWord += char;
    }
  }

  return newWord;
}

// LS solution
// main difference is that uses map to change array and shift to return and delete first char of array

const isLetter = char => /[a-z]/i.test(char);
const isDigit = char => /\d/i.test(char);

function swap(str) {
  if (str.length === 0) return str;

  const chars = str.split("");
  const letters = chars.filter(isLetter);
  const nums = chars.filter(isDigit);

  if (letters.length === 0 || nums.length === 0) return str;

  const swapped = chars.map(char => {
    if (isLetter(char) && nums.length > 0) return nums.shift();
    else if (isDigit(char) && letters.length > 0) return letters.shift();

    return char;
  });

  return swapped.join("");
}