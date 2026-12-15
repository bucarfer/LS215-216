// Unlucky Days
// Write a function that takes a year as an argument and returns the number of 'Friday the 13ths' in that year. You may assume that the year is greater than 1752 (when the modern Gregorian Calendar was adopted by the United Kingdom). You may also assume that the same calendar will remain in use for the foreseeable future.

// takes year as argument
// returns n of Friday 13th

/* P
go to a year
iterate over days and add 1 to count if a Friday is 13th
E
D
A
Iterate over all the months of the given year.
For each month, get the day that falls on the 13th.
Count the 13ths that fall on a Friday.
Return the count.
C
 */

function fridayThe13ths(year) {
  const thirteens = [];

  for (let i = 0; i < 12; i++) {
    thirteens.push(new Date(year, i, 13));
  }

  return thirteens.reduce((count, day) => day.getDay() === 5 ? (count + 1) : count, 0)
}

fridayThe13ths(1986);      // 1
fridayThe13ths(2015);      // 3
fridayThe13ths(2017);      // 2

// simplified version

function fridayThe13ths(year) {
  const thirteens = [];

  for (let month = 0; month < 12; month++) {
    thirteens.push(new Date(year, month, 13))
  }
  return thirteens.filter(day => day.getDay() === 5);
}