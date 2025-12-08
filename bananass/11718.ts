import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: 'Hello\nBaekjoon\nOnline Judge',
    output: 'Hello\nBaekjoon\nOnline Judge',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  return input;
}

export default { solution, testcases };
