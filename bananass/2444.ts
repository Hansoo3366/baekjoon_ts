import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '5',
    output:
      '    *\n   ***\n  *****\n *******\n*********\n *******\n  *****\n   ***\n    *',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const count = Number(input.trim());
  let result = '';
  for (let i = 0; i < count; i++) {
    result += ' '.repeat(count - (i + 1));
    result += '*'.repeat(i * 2 + 1);
    result += '\n';
  }
  for (let j = 0; j < count - 1; j++) {
    result += ' '.repeat(j + 1);
    result += '*'.repeat((count - j - 1) * 2 - 1);

    if (j === count - 2) {
      continue;
    } else {
      result += '\n';
    }
  }

  return result;
}

export default { solution, testcases };
