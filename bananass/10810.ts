import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '5 4\n1 2 3\n3 4 4\n1 4 1\n2 2 2',
    output: '1 2 1 1 0',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const process: string[] = input.split('\n');
  const processItems: string[][] = [];
  const baguni: string[] = process[0].split(' ');
  const result: number[] = [];

  for (let i = 0; i < Number(baguni[0]); i++) {
    result[i] = 0;
  }
  process.forEach((attr, index) => {
    if (index !== 0) {
      processItems.push(attr.split(' '));
    }
  });

  processItems.forEach(attr => {
    for (let i = Number(attr[0]) - 1; i <= Number(attr[1]) - 1; i++) {
      result[i] = Number(attr[2]);
    }
  });

  return result.join(' ');
}

export default { solution, testcases };
