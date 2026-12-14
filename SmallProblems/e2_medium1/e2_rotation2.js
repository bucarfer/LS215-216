// Rotation Part 2
// Write a function that rotates the last n digits of a number. For the rotation, rotate by one digit to the left, moving the first digit to the end.

/* P
rotate digits (last n digits)
rotation to the left
E
affects only num of digits (n) > starts from the end
D
input - number
output - number shifted

intermediate - numeric string (to allow shift)
A
convert num to string

take last digits (n number) and apply help function rotate

return > Number(unchange part + new part)

C
*/

function rotateRightmostDigits(nums, n) {
  let str = String(nums);

  let rotaPart = rotate(str.slice(-n));

  return Number(str.slice(0, str.length - n) + rotaPart);
}

function rotate(str) {
  return str.slice(1) + str[0];
}

console.log(rotateRightmostDigits(735291, 1));      // 735291
console.log(rotateRightmostDigits(735291, 2));      // 735219
console.log(rotateRightmostDigits(735291, 3));      // 735912
console.log(rotateRightmostDigits(735291, 4));      // 732915
console.log(rotateRightmostDigits(735291, 5));      // 752913
console.log(rotateRightmostDigits(735291, 6));      // 352917