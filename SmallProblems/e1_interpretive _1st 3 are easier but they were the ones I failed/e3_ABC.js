/ Now I Know My ABCs
// A collection of spelling blocks has two letters per block, as shown in this list:

// B:O   X:K   D:Q   C:P   N:A
// G:T   R:E   F:S   J:W   H:U
// V:I   L:Y   Z:M

// This limits the words you can spell with the blocks to only those words that do not use both letters from any given block. You can also only use each block once.

// Write a function that takes a word string as an argument and returns true if the word can be spelled using the set of blocks, false otherwise. You can consider the letters to be case-insensitive when you apply the rules.

/* P
the words are case-insensitive - first thing transform them to uppercase
blocks formed by pairs of letters

rules
  - each word can use only each block once
E
D
input = string being checked
output = boolean
A
first thing transform word to uppercase
create array of blocks (each block contains 2 letters)

iterate over the characters of the word:
  create a new array with the blco that matches the character

  if char not in any block (empty array)
    return false

  if char in the blocks
    remove block from array

return true >> if finish iterating over char
C
*/

function isBlockWord(str) {
  str = str.toUpperCase();
  let blocks = ['BO','XK', 'DQ', 'CP', 'NA', 'GT', 'RE', 'FS', 'JW', 'HU', 'VI', 'LY', 'ZM'];

  for (let char of str) {
    let matchingBlock = blocks.filter(block => block.includes(char))[0];

    if (matchingBlock === undefined) {
      return false;
    } else {
      blocks.splice(blocks.indexOf(matchingBlock), 1);
    }
  }

  return true;
}


console.log(isBlockWord('BATCH'));      // true
console.log(isBlockWord('BUTCH'));      // false
console.log(isBlockWord('jest'));       // true