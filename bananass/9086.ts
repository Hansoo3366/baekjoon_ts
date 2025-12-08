import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '3\nACDKJFOWIEGHE\nO\nAB',
    output: 'AE\nOO\nAB',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const [itemCount, ...items] = input.trim().split('\n');
  const result: string[] = [];
  for (let i = 0; i < Number(itemCount); i++) {
    result.push(`${items[i][0]}${items[i][items[i].length - 1]}`);
  }

  return result.join('\n');
}

export default { solution, testcases };
