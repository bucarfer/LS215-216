// Triangle Sides
// A triangle is classified as follows:

// Equilateral: All three sides are of equal length.
// Isosceles: Two sides are of equal length, while the third is different.
// Scalene: All three sides are of different lengths.
// To be a valid triangle, the sum of the lengths of the two shortest sides must be greater than the length of the longest side, and every side must have a length greater than 0. If either of these conditions is not satisfied, the triangle is invalid.

// Write a function that takes the lengths of the three sides of a triangle as arguments and returns one of the following four strings representing the triangle's classification: 'equilateral', 'isosceles', 'scalene', or 'invalid'.

/*  P
E
D
I > 3 INTEGERS
O > string (fromt he 4 options)
A
create conditions

create array with sides
order them with sort

1st condition: (if any side is smaller or eual than 0) || (if sum 2 shortest < longest)
  return 'invalid'
3rd cond (if all sides are equal)
  return 'equilateral'
4th (if 2 sides are equal)
  return 'isosceles'
5th else
  return 'scalene'
C
 */

function triangle(side1, side2, side3) {
  let arr = [side1, side2, side3].sort((a,b) => a - b);
  let uniqueSides = new Set(arr).size;

  if (arr[0] <= 0 || ((arr[0] + arr[1]) <= arr[2])) {
    return 'invalid';
  } else if ( uniqueSides === 1) {
    return 'equilateral';
  } else if ( uniqueSides === 2) {
    return 'isosceles';
  } else {
    return 'scalene';
  }
}

console.log(triangle(3, 3, 3));        // "equilateral"
console.log(triangle(3, 3, 1.5));      // "isosceles"
console.log(triangle(3, 4, 5));        // "scalene"
console.log(triangle(0, 3, 3));        // "invalid"
console.log(triangle(3, 1, 1));        // "invalid"