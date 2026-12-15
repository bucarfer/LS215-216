// Fibonacci Numbers (Procedural)
// In the previous exercise, we developed a recursive solution for computing the nth Fibonacci number. In a language that is not optimized for recursion, some (but not all) recursive functions can be extremely slow and may require massive quantities of memory and/or stack space. If you tested for bigger nth numbers, you might have noticed that getting the 50th fibonacci number already takes a significant amount of time.

// Fortunately, every recursive function can be rewritten as a non-recursive (or procedural) function.

// Rewrite your recursive fibonacci function so that it computes its results without using recursion.

function fibonacci(n) {
  if (n <= 2) {
    return 1;
  }
  let num1 = 1;
  let num2 = 1;
  let idx = 3;
  let result = 2;

  while (idx < n) {
    num1 = num2;
    num2 = result;
    result = num1 + num2;
    idx += 1;
  }

  return result;
}

console.log(fibonacci(20));
console.log(fibonacci(50));
console.log(fibonacci(75));

// LS solution

function fibonacci(n) {
  if (n <= 2) {
    return 1;
  }

  let previous = 1;
  let current = 1;

  for (let count = 3; count <= n; count += 1) {
    let next = previous + current;
    previous = current;
    current = next;
  }

  return current;
}