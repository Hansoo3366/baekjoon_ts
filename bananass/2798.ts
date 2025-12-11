import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '5 21\n5 6 7 8 9',
    output: 21,
  },
  {
    input: '10 500\n93 181 245 214 315 36 185 138 216 295',
    output: 497,
  },
  {
    input: '3 500\n1 2 10',
    output: 13,
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const [firstLine, items] = input
    .trim()
    .split('\n')
    .map(array => array.split(' ').map(Number));
  const N = firstLine[0];
  const M = firstLine[1];
  const result = [];
  for (let i = 0; i < N; i++) {
    // const temp1 = items.toSpliced(items.indexOf(items[i]), 1);
    for (let j = 0; j < N; j++) {
      // const temp2 = temp1.toSpliced(temp1.indexOf(temp1[j]), 1);
      for (let h = 0; h < N; h++) {
        if (
          items[i] + items[j] + items[h] <= M &&
          items[i] !== items[j] &&
          items[i] !== items[h] &&
          items[h] !== items[j]
        ) {
          result.push(items[i] + items[j] + items[h]);
        }
      }
    }
  }

  return Math.max(...result);
}

export default { solution, testcases };
