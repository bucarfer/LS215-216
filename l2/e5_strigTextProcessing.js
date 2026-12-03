// exercise 1

function isUppercase(str) {
  return !str.includes(/[a-z]/);
}

console.log(isUppercase('t'));               // false
console.log(isUppercase('T'));               // true
console.log(isUppercase('Four Score'));      // false
console.log(isUppercase('FOUR SCORE'));      // true
console.log(isUppercase('4SCORE!'));         // true
console.log(isUppercase(''));                // true

// exercise 2

function removeVowels(arr) {
  return arr.map(str => str.replace(/[aeiou]/gi, ''));
}

// exercise 3

function letterCaseCount(str) {
  let obj = { lowercase: 0, uppercase: 0, neither: 0 };
  for (let char of str) {
    if (/[a-z]/.test(char)) {
      obj.lowercase += 1;
    } else if (/[A-Z]/.test(char)) {
      obj.uppercase += 1;
    } else {
      obj.neither += 1;
    }
  }

  return obj;
}

// LS solution

function letterCaseCount(string) {
  const lowerArray = string.match(/[a-z]/g) || [];
  const upperArray = string.match(/[A-Z]/g) || [];
  const neitherArray = string.match(/[^a-z]/gi) || [];

  return {
    lowercase: lowerArray.length,
    uppercase: upperArray.length,
    neither: neitherArray.length,
  };
}

// exercise 4

function wordCap(sentence) {
  return sentence
  .split(' ')
  .map(word => word[0].toUpperCase() + word.slice(1).toLowerCase())
  .join(' ');
}

// exercise 5

function swapCase(word) {
  let newWord = '';

  for (let char of word) {
    if (/[a-z]/.test(char)) {
      newWord += char.toUpperCase();
    } else if (/[A-Z]/.test(char)) {
      newWord += char.toLowerCase();
    } else {
      newWord += char;
    }
  }

  return newWord;
}

// LS solution

function swapCase(string) {
  return string.split('').map(char => {
    if (/[a-z]/.test(char)) {
      return char.toUpperCase();
    } else if (/[A-Z]/.test(char)) {
      return char.toLowerCase();
    } else {
      return char;
    }
  }).join('');
}

// exercise 6

function staggeredCase(sentence) {
  let arr = sentence.split('');

  return arr
    .map((char, index) => (index % 2 === 0)? char.toUpperCase() : char.toLowerCase())
    .join('');
}

// LS solution

function staggeredCase(string) {
  return string
    .split("")
    .map((char, index) => {
      if (index % 2 === 0) {
        return char.toUpperCase();
      } else {
        return char.toLowerCase();
      }
    })
    .join("");
}

// exercise 7

function staggeredCase(sentence) {
  let arr = sentence.split('');
  let even = true;

  return arr
    .map(char => {
      if (/[^A-Za-z]/.test(char)) {
        return char;
      } else if (even) {
        even = !even;
        return char.toUpperCase();
      } else if (!even) {
        even = !even;
        return char.toLowerCase();
      }
    })
    .join('');
}

// exercise 8

function wordLengths(str) {
  if (str) {
    var arr = str.split(' ');
  } else {
    var arr = [];
  }

  return arr.map(word => `${word} ${word.length}`)
}

// LS alternative

function wordLengths(str) {
  let arr = str ? str.split(' ') : [];
  return arr.map(word => `${word} ${word.length}`);
}

// exercise 9

function searchWord(refWord, sentence) {
  let regex = new RegExp(refWord, 'gi');
  return sentence.match(regex).length;
}

// bonus question for only full words

function searchWord(refWord, sentence) {
  let regex = new RegExp(`\\b${refWord}\\b`, 'gi');
  return sentence.match(regex).length;
}

// exercise 10

function searchWord(refWord, sentence) {
  let regex = new RegExp(`\\b${refWord}\\b`, 'i');

  return sentence
    .split(' ')
    .map(word => regex.test(word)? `**${word.toUpperCase()}**` : word)
    .join(' ');
}

// LS alternative using replace

function searchWord(refWord, sentence) {
  let regex = new RegExp(`\\b${refWord}\\b`, 'gi');
  return sentence.replace(regex, `**${refWord.toUpperCase()}**`);
}