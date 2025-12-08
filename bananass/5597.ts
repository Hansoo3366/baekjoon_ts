import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input:
      '3\n1\n4\n5\n7\n9\n6\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\n29\n30',
    output: '2\n8',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const cases: number[] = input.split('\n').map(Number);
  const result: number[] = [];
  for (let i = 1; i <= 30; i++) {
    if (!cases.includes(i)) {
      result.push(i);
    }
  }

  return result.join('\n');
}

export default { solution, testcases };
