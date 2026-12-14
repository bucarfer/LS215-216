// Vigenere Cipher
// The Vigenere Cipher encrypts alphabetic text using polyalphabetic substitution. It uses a series of Caesar Ciphers based on the letters of a keyword. Each letter of the keyword is treated as a shift value. For instance, the letter 'B' corresponds to a shift value of 1, and the letter 'd' corresponds to a shift value of 3. In other words, the shift value used for a letter is equal to its index value in the alphabet. This means that the letters 'a'-'z' are equivalent to the numbers 0-25. The uppercase letters 'A'-'Z' are also equivalent to 0-25.

// Applying the Vigenere Cipher is done sequentially for each character by applying the current shift value to a Caesar Cipher for that particular character. To make this more concrete, let's look at the following example:

// plaintext: Pineapples don't go on pizzas!
// keyword: meat

// Applying the Vigenere Cipher for each alphabetic character:
// plaintext : Pine appl esdo ntgo onpi zzas
// shift     : meat meat meat meat meat meat
// ciphertext: Bmnx mtpe qwdh zxgh arpb ldal

// result: Bmnxmtpeqw dhz'x gh ar pbldal!

/*
'B' > shift val 1
'd' > shift val 3

Rules
-each letter is shifted by index value
  - a-z or A-Z === 0-25

E, based on the example provided
we apply the shift based on the keyword given (letters)
  everytime the keyword ends we start again
  spaces or non alphabetic chars are added withotu changes and do not count for the shift transformation

the case of the keyword does not matter (lower and upper have same value)
  better to transform them always to lowercase

the cipher text keeps the case of the original text

D
input: strings (text and keyword)
output: cipher text

intermediate date
dictionary string 'abcdefghijklmnopqrstuvwxyz'
array with keyword numbers

alternative solution for charCodes
[97-122]

A
create alphabet string
create new empty word > cipherText

get nums of each char of keyword

update keyword = concatenate nums as many times as the lenth of the text

iterate over text
  if char is alpha lower case >>  shift keyword(get num)
  shift char with help function shiftcharlower
  add char to cipherText

  if char is alpha upper case >>  shift keyword(get num)
  shift char with help function shiftCharUpper
  add char to cipherText

  else char === char
  add char to cipherText

return cipherText;

helper function shiftChar(char, num)
init newChar = '';
init aphabet string

get index of char in alphabet
  if (the char of the alphabet with the new index > undefined)
    alphabet += alphabet
  else if (newChar = alphabet[newIndex]);

return newChar
C
*/

function vigenereCipher(text, keyword) {
  keyword = keyword.toLowerCase();

  let alphabetString = 'abcdefghijklmnopqrstuvwxyz'
  let cipherText = ''

  let keywordArr = keyword
                      .split('')
                      .filter(char => /[a-zA-Z]/.test(char))
                      .map(char => alphabetString.indexOf(char));

  while (keywordArr.length < text.length) {
    keywordArr = [...keywordArr, ...keywordArr]
  }

  for (let char of text) {
    if (/[a-z]/.test(char)) {
      let num = keywordArr.shift();
      cipherText += shiftChar(char, num, alphabetString);
    } else if (/[A-Z]/.test(char)) {
      let num = keywordArr.shift();
      cipherText += shiftChar(char, num, alphabetString.toLocaleUpperCase());
    } else {
      cipherText += char;
    }
  }

  return cipherText;
}

function shiftChar(char, num, alphabetString) {
  let idx = alphabetString.indexOf(char) + num;

  while (alphabetString[idx] === undefined) {
    alphabetString += alphabetString;
  }

  return alphabetString[idx];

}

console.log(vigenereCipher("Pineapples don't go on pizzas!", 'meat'));

// LS solution
// start from the begginning of the word instead of adding more words
// simplifying conditions with ternary

  let keywordIndex = 0;

  for (let char of text) {
    if (/[a-z]/i.test(char)) {
      let alphabet = /[a-z]/.test(char)? alphabetString : alphabetString.toUpperCase();
      let num = keywordArr[keywordIdx];

      cipherText += shiftChar(char, num, alphabet);
      keywordIdx = (keywordIdx + 1) % keywordArr.length;
    } else {
      cipherText += char;
    }
  }

  return cipherText;

// simplication of shiftChar
function shiftChar(char, num, alphabetString) {
  let idx = alphabetString.indexOf(char);
  let newIdx = (idx + num) % alphabetString.length;

  return alphabetString[newIdx];

}

// *** final solution after improvements

function vigenereCipher(text, keyword) {
  keyword = keyword.toLowerCase();

  let alphabetString = 'abcdefghijklmnopqrstuvwxyz'
  let cipherText = ''

  let keywordArr = keyword
                      .split('')
                      .filter(char => /[a-zA-Z]/.test(char))
                      .map(char => alphabetString.indexOf(char));

  let keywordIdx = 0;

  for (let char of text) {
    if (/[a-z]/i.test(char)) {
      let alphabet = /[a-z]/.test(char)? alphabetString : alphabetString.toUpperCase();
      let num = keywordArr[keywordIdx];

      cipherText += shiftChar(char, num, alphabet);
      keywordIdx = (keywordIdx + 1) % keywordArr.length;
    } else {
      cipherText += char;
    }
  }

  return cipherText;
}

function shiftChar(char, num, alphabetString) {
  let idx = alphabetString.indexOf(char);
  let newIdx = (idx + num) % alphabetString.length;

  return alphabetString[newIdx];

}

console.log(vigenereCipher("Pineapples don't go on pizzas!", 'meat'));