import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '0 4 2 5 6',
    output: 1,
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const numItems = input.trim().split(' ').map(Number);
  let result = 0;
  numItems.forEach(attr => {
    result += attr * attr;
  });
  return result % 10;
}

export default { solution, testcases };
