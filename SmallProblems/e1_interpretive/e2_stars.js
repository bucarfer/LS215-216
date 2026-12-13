/*Diamonds
Write a function that displays a four-pointed diamond in an nxn grid, where n is an odd integer supplied as an argument to the function. You may assume that the argument will always be an odd integer.
P
- displays 4 sides diamond
- displayed in a nxn grid (n is odd integer provided)
- assumed argument is always an odd number

we can assument we start with an string of n characters > ALL *
  each step replaces one asterisc from begining and one from end by spaces
  we stop when there is only one asterisc left

 5, 4, 3, 2, 1
 we can create a copy to the reverse array starting from 1 until de end
    concatenate it to the beggining
E
D
-input is integer (odd number)
-output multiline string (* + spaces)

intermidiate data >> array of strings
A
if int === 1 > return *
create an empty array
create string of n characters (all *)

For loop with index equal to 2 >> each loop we add 2 - until index is equal to num
  each step we add:
    > spaces repeated > (spaces / 2) times
    > asterisc repeated > (num - spaces) times

we can create a copy to the reverse array starting from index 1 until de end
    concatenate it to the beggining of our array

return combine array line by line
C
*/

function diamond(num) {
  let arr = ['*'.repeat(num)];

  for (let spaces = 2; spaces < num; spaces += 2) {
    arr.push(' '.repeat(spaces / 2) + '*'.repeat(num - spaces));
  }

  let symArr = [...arr].slice(1).reverse();
  let totalArr = [...symArr, ...arr];

  console.log(totalArr.join('\n'));
}

diamond(1);
// logs *
diamond(3);
// logs
//  *
// ***
//  *
diamond(9);
// logs
//     *            4 spaces either
//    ***     3     3 spaces either
//   *****    5     2 spaces either
//  *******   7     1 spaces either
// *********  9
//  *******
//   *****
//    ***
//     *

diamond(15);