import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '2',
    output: '1666',
  },
  {
    input: '3',
    output: '2666',
  },
  {
    input: '6',
    output: '5666',
  },
  {
    input: '187',
    output: '66666',
  },
  {
    input: '500',
    output: '166699',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const target = Number(input.trim());
  // const target = 3;
  let count = 0;
  const result = [];
  let currentNum = 666;

  while (true) {
    if (String(currentNum).indexOf('666') !== -1) {
      result.push(currentNum);
      count++;
    }
    currentNum++;

    if (count === target) {
      break;
    }
  }

  return result[target - 1];
}

export default { solution, testcases };
