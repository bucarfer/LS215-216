// Seeing Stars
// Write a function that displays an 8-pointed star in an nxn grid, where n is an odd integer that is supplied as an argument to the function. The smallest such star you need to handle is a 7x7 grid (i.e., when n is 7).

/* P
display 8 point star >> n x n grid
  - n is always an odd number (minimum n to handle 7)
E
below
idx = 1

- middle is always string with all stars
- 2 spaces === ((math.floor(n / 2)) - idx) + 3 stars (0 space in between)
- 1 space + 3 star (1 space in between)
- 0 space + 3 stars (2 space in between)
D
input integer (num of lines)
output strings logs (n lines of stars)

intermediate data >> array to store lines or log direclty
A
help function starSpace(n)
  init newStr = ''
  start string = '***'
  add n spaces between each star

  for each char
    add star + ' '.repeat(n) to newStr

  return newStr;

create let leadSpace = (math.floor(n / 2)) - 1)
    everyround we reduce it by 1
init let innerSpace = 0
    everyround we add one

create original string with as many stars as n
we init arr with original string

while (leadSpace >= 0) {
arr.push(' '.repeat(leadSpace) + starSpace(innerSpace))
leadSpace -= 1;
innerSpace += 1;

simArr = arr.slice(1).reverse()
fullArr = [...simArr, ...arr]

join all elements with connectior '\n'
log the final string
}

C
*/

function star(n) {
  let leadSpace = Math.floor(n / 2) - 1;
  let innerSpace = 0;

  let lowerRows = ['*'.repeat(n)]; // starting with middle row and included

  while (leadSpace >= 0) {
    lowerRows.push(' '.repeat(leadSpace) + buildStarRow(innerSpace));
    leadSpace -= 1;
    innerSpace += 1;
  }

  let upperRows = lowerRows.slice(1).reverse();
  let fullStar = [...upperRows, ...lowerRows];

  console.log(fullStar.join('\n'));
}

function buildStarRow(innerSpace) {
  return ['*', '*', '*'].join(' '.repeat(innerSpace));
}

star(7);
// logs
// *  *  *
//  * * *
//   ***
// *******
//   ***
//  * * *
// *  *  *

star(9);
// logs
// *   *   *
//  *  *  *
//   * * *
//    ***
// *********
//    ***
//   * * *
//  *  *  *
// *   *   *