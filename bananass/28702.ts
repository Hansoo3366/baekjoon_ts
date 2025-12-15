import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: 'Fizz\nBuzz\n11',
    output: 'Fizz',
  },
  {
    input: '980803\n980804\nFizzBuzz',
    output: '980806',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const items = input.trim().split('\n');
  const texts = ['Fizz', 'Buzz', 'FizzBuzz'];
  let currentNum = 0;
  let currentIdx = 0;
  items.forEach((attr, idx) => {
    if (texts.indexOf(attr) === -1) {
      currentNum = Number(attr);
      currentIdx = idx;
    }
  });
  const nextNum = currentNum + 3 - currentIdx;
  let result: string;
  if (nextNum % 3 === 0 && nextNum % 5 === 0) {
    result = 'FizzBuzz';
  } else if (nextNum % 3 === 0) {
    result = 'Fizz';
  } else if (nextNum % 5 === 0) {
    result = 'Buzz';
  } else {
    result = String(nextNum);
  }
  return result;
}

export default { solution, testcases };
