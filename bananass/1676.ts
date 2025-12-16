import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '10',
    output: '2',
  },
  {
    input: '81',
    output: '19',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  let num = Number(input.trim());
  let count = 0;
  while (num >= 5) {
    count += Math.floor(num / 5);
    num = num / 5;
  }

  return count;
}

export default { solution, testcases };
