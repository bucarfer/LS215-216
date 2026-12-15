// Word to Digit
// Write a function that takes a sentence string as an argument and returns that string with every occurrence of a "number word" — 'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine' — converted to its corresponding digit character.

/* P

E
D
input: string with number words
output: string with numbers

inter: array
    number word = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']
A
init arr with numberWords
convert str to array
-iterate over array, (use forEach)
  create. regex for each numword
  replace the regex by the numeric value in the sentence (with indexOf) and reassign the value of sentence to the new one

  return sentence
C
*/

function wordToDigit(sentence) {
  const NUM_WORDS= ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']

  NUM_WORDS.forEach((word, index) => {
    let regex = RegExp(word, 'g');
    sentence = sentence.replace(regex, index);
  })

  return sentence;

}

console.log(wordToDigit('Please call me at five five five one two three four. Thanks.'));
// "Please call me at 5 5 5 1 2 3 4. Thanks."