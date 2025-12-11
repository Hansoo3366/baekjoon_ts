import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '13',
    output: 3,
  },
  {
    input: '58',
    output: 5,
  },
  {
    input: '36',
    output: 4,
  },
  {
    input: '1',
    output: 1,
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const N = Number(input.trim());
  let count = 1;
  let tempN = N - 1;
  while (true) {
    if (tempN > 6 * count) {
      tempN = tempN - 6 * count;
      count++;
    } else {
      if (tempN !== 0) {
        count++;
      }

      break;
    }
  }
  return count;
}

export default { solution, testcases };
