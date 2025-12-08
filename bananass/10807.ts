import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '11\n1 4 1 2 4 2 4 2 3 4 4\n2',
    output: '3',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const cases: string[] = input.split('\n');
  const result: number[] = cases[1].split(' ').map(Number);

  return result.filter(attr => Number(cases[2]) === attr).length;
}

export default { solution, testcases };
