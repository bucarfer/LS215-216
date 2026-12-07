// B:O   X:K   D:Q   C:P   N:A
// G:T   R:E   F:S   J:W   H:U
// V:I   L:Y   Z:M

// This limits the words you can spell with the blocks to only those words that do not use both letters from any given block. You can also only use each block once.

// Write a function that takes a word string as an argument, and returns true if the word can be spelled using the set of blocks, or false otherwise. You can consider the letters to be case-insensitive when you apply the rules.


// P
// -check words that can be spelled with letters blocks (convert to object)
//   -you can use only one word for each block and only once (case insensitive)
// E
// isBlockWord('BATCH');      // true
// isBlockWord('BUTCH');      // false
// isBlockWord('jest');       // true
// D
// blocks - transform to array of pairs of letters
// input - string
// output - boolean
// // A
// - transform blocks into array of string blocks (letters pairs), transform it to an object to count
// - iterate through string > converted to upper case:
//     iterate through all the blocks:
//       if char in any of the blocks:
//           remove block
//       else >> return false

// - return true
// C

function isBlockWord(string) {
  let blocks = ['BO', 'XK', 'DQ', 'CP', 'NA', 'GT', 'RE', 'FS', 'JW', 'HU', 'VI', 'LY', 'ZM'];

  let blocksObj = {};
  blocks.forEach(block => blocksObj[block] = 0);

  let blocksStr = '';
  blocks.forEach(block => blocksStr += block);

  let str = string.toUpperCase();

  for (let char of str) {
    if (blocksStr.indexOf(char) === -1) {
      return false;
    }
    for (let block of blocks) {
      if (block.includes(char)) {
        blocksObj[block] += 1;
      }
    }
  }

  let count = Object.values(blocksObj);

  for (item of count) {
    if (item > 1) {
      return false;
    }
  }

  return true;
}

console.log(isBlockWord('BATCH'));      // true
console.log(isBlockWord('BUTCH'));      // false
console.log(isBlockWord('jest'));       // true

// LS alternative to my solution

function isBlockWord(string) {
  let blocks = ['BO', 'XK', 'DQ', 'CP', 'NA', 'GT', 'RE', 'FS', 'JW', 'HU', 'VI', 'LY', 'ZM'];

  let blocksObj = {};
  blocks.forEach(block => blocksObj[block] = 0);

  let str = string.toUpperCase();

  for (let char of str) {
    let foundBlock = false;

    for (let block of blocks) {
      if (block.includes(char)) {
        foundBlock = true;
        blocksObj[block] += 1;
      }
    }

    if (!foundBlock) {
      return false;
    }
  }

  for (let count of Object.values(blocksObj)) {
    if (count > 1) {
      return false;
    }
  }

  return

  // LS solution

  function isBlockWord(word) {
  let blocks = ['BO', 'XK', 'DQ', 'CP', 'NA', 'GT', 'RE', 'FS', 'JW', 'HU', 'VI', 'LY', 'ZM'];
  let usedBlocks = [];

  word = word.toUpperCase();

  for (let char of word) {
    let matchingBlock = blocks.find(block => block.includes(char));

    if (!matchingBlock || usedBlocks.includes(matchingBlock)) {
      return false;
    }

    usedBlocks.push(matchingBlock);
  }

  return true;
}