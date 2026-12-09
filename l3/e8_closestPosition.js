// closest oponent

// Write a function that returns the position of the closest active opponent. If two opponents are equidistant, return the opponent with the higher position on the board.


/* P
1. function that returns position of closest oponent
2.if equidistant return highest position

1.I assume that positions are always integers or null
2. If all positios are null? > it will return null
3. If reference position is 0 (no prob with abs values)
4. If positions are negative (no prob with abs values)

E */
console.log(findClosestOpponent({
  "Opponent 1" : 1,
  "Opponent 2" : 15,
  "Opponent 3" : 37
}, 10)); // 15

console.log(findClosestOpponent({
  "Opponent 1a" : 1,
  "Opponent 1b" : 5
}, 3)); // 5

console.log(findClosestOpponent({
  "Opponent 1a" : 1, "Opponent 1b" : 5,
  "Opponent 1c" : 50, "Opponent 1d" : 100, "Opponent 1e" : null
}, 150)); // 100

// edge cases
console.log(findClosestOpponent({
  "Opponent 1a" : 1,
  "Opponent 1b" : -5
}, 3)); // 1

console.log(findClosestOpponent({
  "Opponent 1a" : 1,
  "Opponent 1b" : 5
}, 0)); // 1

console.log(findClosestOpponent({
  "Opponent 1a" : null,
  "Opponent 1b" : null
}, 5)); // 1
/*
D
input: object with positions {name: position}, integer (ref position)
output: integer (position of closest element or highest)
A
create variables
> PositionsValues Object.values(positions) array
    >> IMP ignore inactive positions (null)
> closestPosition (calculate based on first value)
> difference (calculate based on first value)

iterate through array of values:
  if (refPosition - position) (abs) is less than difference
    replace differece
    replace closestPosition
  else if (refPosition - position) is equal than difference
    if Position > closestPosition (abs)
      replace differece
      replace closestPosition

return closestPosition;
C */

function findClosestOpponent(positions, refPosition) {
  let positionsValues = Object.values(positions)
    .filter(position => position !== null);

  let closestPosition = positionsValues[0];
  let difference = Math.abs(closestPosition - refPosition);

  for (let position of positionsValues) {
    if (Math.abs(position - refPosition) < difference) {
      difference = Math.abs(position - refPosition);
      closestPosition = position;
    } else if (Math.abs(position - refPosition) === difference) {
        if (position > closestPosition) {
          difference = Math.abs(position - refPosition);
          closestPosition = position;
        }
    }
  }

  return closestPosition === undefined ? null : closestPosition;
}

// Alternative solution using reduce

function findClosestOpponent(positions, position) {
  let activeOpponents = Object.values(positions).filter(
    opponentPosition => opponentPosition !== null
  );

  return activeOpponents.reduce((closestPosition, opponentPosition) => {
    if (closestPosition === null) {
      return opponentPosition;
    }

    let currentDistance = Math.abs(opponentPosition - position);
    let closestDistance = Math.abs(closestPosition - position);

    if (
      currentDistance < closestDistance ||
      (currentDistance === closestDistance &&
       opponentPosition > closestPosition)
    ) {
      return opponentPosition;
    }

    return closestPosition;
  }, null);
}
