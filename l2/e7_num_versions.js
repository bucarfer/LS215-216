function compareVersions(version1, version2) {
  if (notVersion(version1) || notVersion(version2)) {
    return null;
  }

  let arr1 = version1.split('.').map(Number);
  let arr2 = version2.split('.').map(Number);
  let shorter = undefined;

  if (arr1.length < arr2.length) {
    shorter = arr1;
  } else if (arr1.length > arr2.length) {
    shorter = arr2;
  }

  while (arr1.length !== arr2.length) {
    shorter.push(0);
  }

  for (let idx = 0; idx < arr1.length; idx++) {
    if (compareNums(arr1[idx], arr2[idx]) !== 0) {
      return compareNums(arr1[idx], arr2[idx]);
    }
  }

  return 0;
}

function compareNums(num1, num2) {
  if (num1 < num2) {
    return -1;
  } else if (num1 > num2) {
    return 1;
  } else {
    return 0;
  }
}

function notVersion(num) {
  if ((num.match(/[^0-9\.]/g)) ||
    (num[0] === '.') ||
    (num[num.length - 1] === '.') ||
    (num.match(/.*\.\..*/)) ||
    (num === '')) {
      return true;
    }

  return false;
}

// compare to numbers divded by dots

// rules
//   -if num are not a num or a dot > return null
//   -if 1st num < 2nd -> return -1
//   -if 1st num > 2nd -> return 1
//   if both numbers are equal return 0

// P E
//  Data
//  input > 2 numbers
//  array of numbers

// output number 1, -1, 0 or null
//   A
//   if any elements includes something different to a num -- return null
  //   use regex of string version of both numbers
  //   remove also numbes than starts or ends with dot

//   check both numbers
//   divide them by dots in array

//   remove any end items that are zero
//   compare lenghts and add 0s value until lengths are equal

//   compare numbers one by one by index of shortest array
//   - if num1 < num2 -- return 1
//   - if num1 > num2 -- return -1
//   - if equal move to next index

//    return 0 (this means all nums are equal)
//    C
//    C

// Examples of generic cases

console.log(compareVersions('0.1', '1') === -1);
console.log(compareVersions('1.3', '1.2') === 1);
console.log(compareVersions('1.2.0.0', '1.18.2') === -1);
console.log(compareVersions('1.2.2.0', '1.2.2') === 0);
console.log(compareVersions('1.2.2.1', '1.2.2') === 1);

// edge cases

console.log(compareVersions('1.2.a.1', '1.2.2') === null);
console.log(compareVersions('1.2.2.1', '1.a') === null);
console.log(compareVersions('*, --a') === null);
console.log(compareVersions('.1.2.0.0', '1.18.2') === null);
console.log(compareVersions('1.2.0.0', '1.18.2.') === null);
console.log(compareVersions('1..0', '2.0') === null);
console.log(compareVersions('', '2.0') === null);


// LS solution

function compareVersions(versionA, versionB) {
  let validChars = /^[0-9]+(\.[0-9]+)*$/;

  if (!validChars.test(versionA) || !validChars.test(versionB)) {
    return null;
  }

  let aParts = versionA.split('.').map(Number);
  let bParts = versionB.split('.').map(Number);
  let maxLength = Math.max(aParts.length, bParts.length);

  for (let i = 0; i < maxLength; i += 1) {
    let aValue = aParts[i] || 0;
    let bValue = bParts[i] || 0;

    if (aValue > bValue) {
      return 1;
    } else if (aValue < bValue) {
      return -1;
    }
  }

  return 0;
}