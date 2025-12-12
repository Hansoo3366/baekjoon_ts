import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '2 1 5',
    output: 4,
  },
  {
    input: '5 1 6',
    output: 2,
  },
  {
    input: '100 99 1000000000',
    output: 999999901,
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const items = input.trim().split(' ').map(Number);

  return Math.ceil((items[2] - items[0]) / (items[0] - items[1])) + 1;
}

export default { solution, testcases };
