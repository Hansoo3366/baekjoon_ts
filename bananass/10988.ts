import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: 'level',
    output: 1,
  },
  {
    input: 'baekjoon',
    output: 0,
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const text = input.trim().split('');

  return text.join('') === text.reverse().join('') ? 1 : 0;
}

export default { solution, testcases };
