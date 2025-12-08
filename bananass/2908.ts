import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '734 893',
    output: 437,
  },
  {
    input: '221 231',
    output: 132,
  },
  {
    input: '839 237',
    output: 938,
  },
] satisfies Testcases;

function solution(input: Input): Output {
  let [a, b] = input.trim().split(' ');
  [a, b] = [a.split('').reverse().join(''), b.split('').reverse().join('')];

  return Math.max(Number(a), Number(b));
}

export default { solution, testcases };
