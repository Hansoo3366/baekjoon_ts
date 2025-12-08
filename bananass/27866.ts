import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: 'Sprout\n3',
    output: 'r',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const [word, count] = input.trim().split('\n');

  return word[Number(count) - 1];
}

export default { solution, testcases };
