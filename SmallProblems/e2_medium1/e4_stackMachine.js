/*
P
-mult operation
  > removes value from stack
  > removed val * register val
  > stores result in register again

  Rules
- n: > place num in register (stack not modifed)
- PUSH: push reg val into stack (register val also remains)
- ADD: pop from stack > add to register > update register value
- SUBB: same but substrack
- MULT: same but mult
- DIV: same but divide and get full integer number
- REMAINDER: same with remainder
- POP: remove item from stack > replaces the register val
- PRINT: print register value
E
D
input - string of words and numbers separated by spaces
output - depending on the arguments, most of the time integers if we finish with PRINT
A
create an empty array
init a val called registered to 0

divide string with split into different elements:

iterate over all the elements and
  create conditions for all different options
C
*/

function minilang(str) {
  let stack = [];
  let register = 0;

  let input = str.split(' ');

  input.forEach(item => {
    if (/^-?\d+$/.test(item)) {
      register = Number(item);
    } else if (item === 'PUSH') {
      stack.push(register);
    } else if (item === 'ADD') {
      register += stack.pop();
    } else if (item === 'SUB') {
      register -= stack.pop();
    } else if (item === 'MULT') {
      register *= stack.pop();
    } else if (item === 'DIV') {
      register = Math.floor(register / stack.pop());
    } else if (item === 'REMAINDER') {
      register %= stack.pop();;
    } else if (item === 'POP') {
      register = stack.pop();
    } else if (item == 'PRINT') {
      console.log(register);
    }
  })
}

minilang('PRINT');
// 0

minilang('5 PUSH 3 MULT PRINT');
// 15

minilang('5 PRINT PUSH 3 PRINT ADD PRINT');
// 5
// 3
// 8

minilang('5 PUSH POP PRINT');
// 5

minilang('3 PUSH 4 PUSH 5 PUSH PRINT ADD PRINT POP PRINT ADD PRINT');
// 5
// 10
// 4
// 7

minilang('3 PUSH PUSH 7 DIV MULT PRINT');
// 6

minilang('4 PUSH PUSH 7 REMAINDER MULT PRINT');
// 12

minilang('-3 PUSH 5 SUB PRINT');
// 8

minilang('6 PUSH');
// (nothing is printed because the `program` argument has no `PRINT` commands)

// LS solution using switch (arg)

function minilang(program) {
  let register = 0;
  const stack = [];

  program.split(' ').forEach(token => {
    switch (token) {
      case 'ADD':
        register += stack.pop();
        break;
      case 'DIV':
        register = Math.floor(register / stack.pop());
        break;
      case 'REMAINDER':
        register = Math.floor(register % stack.pop());
        break;
      case 'MULT':
        register *= stack.pop();
        break;
      case 'SUB':
        register -= stack.pop();
        break;
      case 'PUSH':
        stack.push(register);
        break;
      case 'POP':
        register = stack.pop();
        break;
      case 'PRINT':
        console.log(register);
        break;
      default:
        register = parseInt(token, 10);
    }
  });
}