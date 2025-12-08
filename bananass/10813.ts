import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '5 4\n1 2\n3 4\n1 4\n2 2',
    output: '3 1 4 2 5',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const cases: string[][] = [];
  const result: number[] = [];
  input.split('\n').forEach((attr, index) => {
    cases[index] = attr.split(' ');
  });

  for (let i = 0; i < Number(cases[0][0]); i++) {
    result[i] = i + 1;
  }
  cases.forEach((attr, index) => {
    if (index !== 0) {
      [result[Number(attr[0]) - 1], result[Number(attr[1]) - 1]] = [
        result[Number(attr[1]) - 1],
        result[Number(attr[0]) - 1],
      ];
    }
  });
  return result.join(' ');
}

export default { solution, testcases };
