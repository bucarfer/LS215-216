/*
P
message encoded using Rail Fence cipher

rules for encoding
  1.number of fences (dividing characters in all fences)
  2.zig-zag path (first down - second up)
  3. combine letters with new order, 1st fence first, second next, etc

To decode we need to add the characters back to the fence based on the numbers

E
W . . . . . I . . . . . ? . . . ? . . . ? . . . ?   (jump of 6)
. ? . . . ? . ? . . . ? . ? . ? . ? . ? . ? . ? .   (jump of 4)
. . ? . ? . . . ? . ? . . . ? . . . ? . . . ? . .   (jump of 4)
. . . ? . . . . . ? . ? . . . ? . . . ? . . . ? . .

? . . . ? . . . ? . . . ? . . . ? . . . ? . . . ?
. ? . ? . ? . ? . ? . ? . ? . ? . ? . ? . ? . ? .
. . ? . . . ? . . . ? . . . ? . . . ? . . . ? . .

0, 4, 8, 12.
1, 3, 5, 7, 9
2, 6, 10, 14

1, 3, 5, 7

the example removes the spaces but I will keep them becuase I dont know how to bring them back if not when decoding

D
input: string and integer (n of rows)
intermediate: array of arrays
final output: string
A
create array of arrays with empty strings
  n of arrays give by integer
  lenth of array > length of string

iterate over string converted to array
  add a character to each array by order
  follow pattern [0, 1, 2, 1, 0, 1, 2, 1, 0 ...] and keep repeating while there are characters
    hardest thing is to find a way to acheive the zigzag patter - increase the rows up to (n -1) and then decrease until 0 as long as there are characters left
        solution >> use 2 variables (counting rows and direction and alternate them)

convert each array to string and concatenate them

for the decoding function (that I will not provide)
  1. we want to create arr with elements to be filled following zig-zag pattern with a special character
  2. following the rows order and replacing only the placeholders previously marked in each array we replace them with the encoded string one by one
  3. we create a new string reading the characters with the same loop patterns that we used to create the zig-zag
  4. we return the decoded string
C
*/
function encodingString(str, rows) {
  str = str.replace(/\s/g, '');

  let workArr = createArr(str, rows);

  let currentRow = 0;
  let direction = 1;


  for (let char = 0; char < str.length; char++) {
    workArr[currentRow][char] = str[char];

    if (currentRow === rows - 1) {
      direction = -1;
    } else if (currentRow === 0) {
      direction = 1;
    }

    currentRow += direction;
  }

  let encodStr = '';

  for (let arr of workArr) {
    encodStr += arr.join('');
  }

  return encodStr;
}

function createArr(str, rows) {
  let workArr = [];

  for (let row = 0; row < rows; row++) {
      workArr.push([]);

    for (let col = 0; col < str.length; col++) {
      workArr[row][col] = '';
    }
  }

  return workArr;
}

let string = "WE ARE DISCOVERED FLEE AT ONCE";
console.log(encodingString(string, 3)); //WECRLTEERDSOEEFEAOCAIVDEN