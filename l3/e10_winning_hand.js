// Problem Description
// For this imaginary card game, a card can have 1 of 4 different colors: black, red, green, or blue. All the other card attributes, including its suit and value, are the same as in a normal deck.

// A winning hand contains exactly four cards. Consider each property separately: the four colors must be all the same or all different. The same rule applies to the four suits and to the four values.

// Write a function that determines whether its argument constitutes a winning hand.

/* P
1. 4 cards determine a winning hand
2. Winning hand:
  - 4 cards need to pass the following 3 conditions:
      >> all different or all same (color)
      >> all different or all same (suit)
      >> all different or all same (values)

  - Anything else returns false
E
 */
console.log(isWinningHand([
  { color: "red", value: "A", suit: "diamonds" },
  { color: "red", value: 2, suit: "clubs" },
  { color: "red", value: 3, suit: "hearts" },
  { color: "red", value: 4, suit: "spades" }
]) === true);

console.log(isWinningHand([
  { color: "black", value: 3, suit: "hearts" },
  { color: "red", value: 2, suit: "hearts" },
  { color: "green", value: 4, suit: "clubs" },
  { color: "blue", value: 8, suit: "hearts" }
]) === false);

console.log(isWinningHand([
  { color: "blue", value: 3, suit: "hearts" },
  { color: "blue", value: 3, suit: "diamonds" },
  { color: "blue", value: 3, suit: "clubs" },
  { color: "blue", value: 3, suit: "spades" }
]) === true);

console.log(isWinningHand([
  { color: "black", value: "Q", suit: "clubs" },
  { color: "green", value: "Q", suit: "diamonds" },
  { color: "red", value: "Q", suit: "hearts" },
  { color: "blue", value: "Q", suit: "spades" }
]) === true);

console.log(isWinningHand([
  { color: "black", value: "J", suit: "diamonds" },
  { color: "black", value: "Q", suit: "diamonds" },
  { color: "black", value: "K", suit: "diamonds" },
  { color: "black", value: "A", suit: "diamonds" }
]) === true);

console.log(isWinningHand([
  { color: "black", suit: "clubs", value: "Q" },
  { color: "green", value: "Q", suit: "diamonds" },
  { suit: "hearts", color: "red", value: "Q" },
  { color: "blue", value: "Q", suit: "spades" }
]) === true);

console.log(isWinningHand([]) === false);
console.log(isWinningHand([
  { color: "black", value: "Q", suit: "diamonds" },
]) === false);
console.log(isWinningHand([
  { color: "black", value: "Q", suit: "diamonds" },
  { color: "blue", value: "Q", suit: "clubs" },
]) === false);
console.log(isWinningHand([
  { color: "red", value: 2, suit: "clubs" },
  { color: "red", value: 3, suit: "clubs" },
  { color: "red", value: 4, suit: "clubs" },
  { color: "red", value: 5, suit: "clubs" },
  { color: "red", value: 6, suit: "clubs" }
]) === false);
/*
D
input > array of 4 objects with (color, value and suit as keys)
output > boolean
A
If there are more or less than 4 cards >> return false
create 3 sets with for color, value and suit
iterate through cards with for each
for each card add the values to the sets

return all set.sizes are either 4 or 1
C
 */

function isWinningHand(hand) {
if (hand.length !== 4) {
  return false;
}

let color = new Set();
let value = new Set();
let suit = new Set();

hand.forEach(card => {
  color.add(card['color']);
  value.add(card['value']);
  suit.add(card['suit']);
})

return (color.size === 1 || color.size === 4) &&
    (value.size === 1 || value.size === 4) &&
    (suit.size === 1 || suit.size === 4);
}

// LS alternative using arrays
function isWinningHand(cards) {
  if (cards.length !== 4) return false;
  const keys = ["color", "value", "suit"];

  for (let key of keys) {
    let values = cards.map(card => card[key]);
    let uniqueValues = filterOutDupes(values);
    if ([2, 3].includes(uniqueValues.length)) return false;
  }

  return true;
}

function filterOutDupes(arr) {
  let uniques = [];
  arr.forEach(value => {
    if (!uniques.includes(value)) uniques.push(value);
  });

  return uniques;
}