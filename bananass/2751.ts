import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '5\n5\n4\n3\n2\n1',
    output: '1\n2\n3\n4\n5',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const [count, ...items] = input.trim().split('\n').map(Number);
  items.sort((a, b) => a - b);
  return items.join('\n');
}

export default { solution, testcases };
