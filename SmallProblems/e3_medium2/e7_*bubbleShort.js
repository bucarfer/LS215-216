// Bubble Sort
// 'Bubble Sort' is one of the simplest sorting algorithms available. Although it is not an efficient algorithm, it is an excellent exercise for student developers. In this exercise, you will write a function that sorts an array using the bubble sort algorithm.

// A bubble sort works by making multiple passes (iterations) through an array. On each pass, the two values of each pair of consecutive elements are compared. If the first value is greater than the second, the two elements are swapped. This process is repeated until a complete pass is made without performing any swaps — at which point the array is completely sorted.

// Write a function that takes an array as an argument and sorts that array using the bubble sort algorithm described above. The sorting should be done "in-place" — that is, the function should mutate the array. You may assume that the array contains at least two elements.

/* P
iterate left to righ
each iteration compare pairs
  if first val > second > swapped
keep iterating until we dont perform any swapped
E
D
I array (at least 2 elements)
O (same array sorted) > mutation

intermediate
var > to count swaps
A
create var swaps initialised as true

while (swapped is true)
  swapped = false
  call helper function;

helper swapped
  iterate the array (finishing at length -1)
  if arr[idx] > arr[idx + 1]
    swapped elements
    swapped = true

C
*/

function bubbleSort(arr) {
  let swapped = true;

  while (swapped) {
    swapped = false;

    for (let idx = 0; idx < arr.length - 1; idx++) {
      if (arr[idx] > arr[idx + 1]) {
        [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];

        swapped = true;
      }
    }
  }
}

const array1 = [5, 3];
bubbleSort(array1);
console.log(array1);    // [3, 5]

const array2 = [6, 2, 7, 1, 4];
bubbleSort(array2);
console.log(array2);    // [1, 2, 4, 6, 7]

const array3 = ['Sue', 'Pete', 'Alice', 'Tyler', 'Rachel', 'Kim', 'Bonnie'];
bubbleSort(array3);
console.log(array3);

// ["Alice", "Bonnie", "Kim", "Pete", "Rachel", "Sue", "Tyler"]

// Using a helper function

function bubbleSort(arr) {
  let swapped = true;

  while (swapped) {
    swapped = swapArr(arr);
  }
}

function swapArr(arr) {
  let swapped = false;

  for (let idx = 0; idx < arr.length - 1; idx++) {
    if (arr[idx] > arr[idx + 1]) {
      [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]]
      swapped = true;
    }
  }

  return swapped
}