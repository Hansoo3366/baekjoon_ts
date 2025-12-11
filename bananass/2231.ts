import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '216',
    output: 198,
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const N = Number(input.trim());
  let result = 0;
  for (let i = 0; i < N; i++) {
    let sum = 0;
    String(i)
      .split('')
      .map(Number)
      .forEach(attr => {
        sum += attr;
      });
    if (i + sum === N) {
      result = i;
      break;
    }
  }

  return result;
}

export default { solution, testcases };
