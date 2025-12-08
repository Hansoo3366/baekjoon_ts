import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: 'pulljima',
    output: 8,
  },
] satisfies Testcases;

function solution(input: Input): Output {
  return input.trim().length;
}

export default { solution, testcases };
