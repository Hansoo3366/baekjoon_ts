import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: 'The Curious Case of Benjamin Button\n',
    output: 6,
  },
  {
    input: ' The first character is a blank\n',
    output: 6,
  },
  {
    input: 'The last character is a blank \n',
    output: 6,
  },
  {
    input: '',
    output: 0,
  },
] satisfies Testcases;

function solution(input: Input): Output {
  return input.trim() === '' ? 0 : input.trim().split(' ').length;
}

export default { solution, testcases };
