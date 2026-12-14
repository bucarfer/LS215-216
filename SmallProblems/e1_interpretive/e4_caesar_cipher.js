// Caesar Cipher
// Write a function that implements the Caesar Cipher. The Caesar Cipher is one of the earliest and simplest ways to encrypt plaintext so that a message can be transmitted securely. It is a substitution cipher in which each letter in a plaintext is substituted by the letter located a given number of positions away in the alphabet. For example, if the letter 'A' is right-shifted by 3 positions, it will be substituted with the letter 'D'. This shift value is often referred to as the key. The "encrypted plaintext" (ciphertext) can be decoded using this key value.

// The Caesar Cipher only encrypts letters (including both lower and upper case). Any other character is left as is. The substituted letters are in the same letter case as the original letter. If the key value for shifting exceeds the length of the alphabet, it wraps around from the beginning.

/* P
get an string return chars right shifted by N

Rules
  case sensitive - lower stay lower and upper stay upper
  if letter outside alphabet we start again from beginning
  only replaces alphabetic chars > others remain the same
E
below
D
input string and integer
output string shifted
A
iterate over string passed
  if char is alphabetic > rightshift the char
  add new value to newStr

  else >> add char unchange to newStr

return new string

helper function - rightshift (char, n)
  charCode = char.charCodeAt(0) >
  new char code is charCode + n
    if charCode is greater than charcode of z start from a again

  newChar = String.fromCharCode(newCharCode)
  return newChar

charcodeLower = 97-122
charcodeUpper = 65-90
C
*/

function caesarEncrypt(string, num) {
  let newStr = '';

  for (let char of string) {
    if (/[a-zA-Z]/.test(char)) {
      newStr += rightShift(char, num);
    } else {
      newStr += char;
    }
  }

  return newStr;
}

function rightShift(char, num) {
  const UPPER_A = 65;
  const UPPER_Z = 90;
  const LOWER_A = 97;
  const LOWER_Z = 122;

  num = num % 26;
  let charCode = char.charCodeAt(0);

  if (charCode >= UPPER_A && charCode <= UPPER_Z) {
    charCode += num;
    if (charCode > UPPER_Z) {
      charCode = charCode -UPPER_Z + UPPER_A - 1;
    }
  } else if (charCode >= LOWER_A && charCode <= LOWER_Z) {
    charCode += num;
    if (charCode > LOWER_Z) {
      charCode = charCode - 122 + LOWER_A - 1;
    }
  }

  return String.fromCharCode(charCode);
}

// simple shift
caesarEncrypt('A', 0);       // "A"
caesarEncrypt('A', 3);       // "D"

// wrap around
caesarEncrypt('y', 5);       // "d"
caesarEncrypt('a', 47);      // "v"

// all letters
caesarEncrypt('ABCDEFGHIJKLMNOPQRSTUVWXYZ', 25);
// "ZABCDEFGHIJKLMNOPQRSTUVWXY"
caesarEncrypt('The quick brown fox jumps over the lazy dog!', 5);
// "Ymj vznhp gwtbs ktc ozrux tajw ymj qfed itl!"

// many non-letters
caesarEncrypt('There are, as you can see, many punctuations. Right?; Wrong?', 2);
// "Vjgtg ctg, cu aqw ecp ugg, ocpa rwpevwcvkqpu. Tkijv?; Ytqpi?"

// LS solution using stirngs of alphabets

function caesarEncrypt(plaintext, key) {
  const upperAlphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowerAlphabet = 'abcdefghijklmnopqrstuvwxyz';
  let ciphertext = '';

  plaintext.split('').forEach(char => {
    if (char >= 'A' && char <= 'Z') {
      ciphertext += encrypt(char, key, upperAlphabet);
    } else if (char >= 'a' && char <= 'z') {
      ciphertext += encrypt(char, key, lowerAlphabet);
    } else {
      ciphertext += char;
    }
  });

  return ciphertext;
}

function encrypt(letter, key, alphabet) {
  const letterPos = alphabet.indexOf(letter);

  for (let step = 1; step <= key; step += 1) {
    if (!alphabet[letterPos + step]) {
      alphabet += alphabet;
    }

    letter = alphabet[letterPos + step];
  }

  return letter;
}

function encrypt(letter, key, alphabet) {
  const letterPos = alphabet.indexOf(letter);

  while (!alphabet[letterPos + key]) {
    alphabet += alphabet;
  }

  return alphabet[letterPos + key];
}