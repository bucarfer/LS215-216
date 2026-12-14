// 1000 Lights
// You have a bank of switches before you, numbered from 1 to n. Every switch is connected to exactly one light that is initially off. You walk down the row of switches and toggle every one of them. You walk back to the beginning of the row and start another pass. On this second pass, you toggle switches 2, 4, 6, and so on. On the third pass, you go back to the beginning again, this time toggling switches 3, 6, 9, and so on. You continue to repeat this process until you have gone through n repetitions.

// Write a program that takes one argument—the total number of switches—and returns an array of the lights that are on after n repetitions.

DID NOT MANAGE TO SOLVE IT, GOT CONFUSED WITH THE ARRAYS SINCE THEY ALL STARTED WITH 1

IMPORTANT TO REMEMBER MAP OR FILTER CREATE A NEW ARRAY

/* P
array of lights from 1 to n

Rules
  1.we switch lights for each round
  2.every round focuses on multiples of the index
    > start with index  > turns on all lights
    > every round we swich lights that are multiple of the index
    > ends with index n (5)

E
*/
// lightsOn(5);        // [1, 4] >> 1, 2, 3, 4, 5
// Detailed result of each round for `5` lights
// Round 1: all lights are on (idx 1)
// Round 2: lights 2 and 4 are now off;     1, 3, and 5 are on
// Round 3: lights 2, 3, and 4 are now off; 1 and 5 are on
// Round 4: lights 2 and 3 are now off;     1, 4, and 5 are on
// Round 5: lights 2, 3, and 5 are now off; 1 and 4 are on

// lightsOn(100);      // [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
/*
D
input - intefer with amount of rounds
output - array with lights on
A
we create an array with num of switches (all false)

we loop over for indexes from 1 to n
  for each round we swich indexes that are multiples of current round

we return array with elements that are switch on (true) with filter

C
 */

function lightsOn(switches) {
  let arr = [];
  for (let idx = 1; idx <= switches; idx++) {
    arr.push(false);
  }

  for (let round = 1; round <= switches; round++) {
      for (let idx = 0; idx < switches; idx++) {
        if ((idx + 1) % round === 0) {
          arr[idx] = !arr[idx];
        }
      }
  }

  let result = [];

  arr.forEach((light, index) => {
    if (light) {
      result.push(index + 1);
    }
  });

  return result;
}


console.log(lightsOn(5));
console.log(lightsOn(100));

// is it always an integer , deal with strings?
// integer positive
// empty argument ?

// LS solution

function lightsOn(n) {
  let lights = initializeLights(n);

  for (let i = 1; i <= n; i += 1) {          // rounds: 1..n
    lights = toggleLights(lights, i);
  }

  let result = [];
  for (let i = 0; i < n; i += 1) {           // indices: 0..n-1
    if (lights[i]) {
      result.push(i + 1);
    }
  }

  return result;
}

function initializeLights(n) {
  const lights = [];

  for (let i = 0; i < n; i += 1) {
    lights.push(false);
  }

  return lights;
}

function toggleLights(lights, round) {
  return lights.map((light, index) => (index + 1) % round === 0 ? !light : light);
}

