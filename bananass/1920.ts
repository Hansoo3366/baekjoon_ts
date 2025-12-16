import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '5\n4 1 5 2 3\n5\n1 3 7 9 5',
    output: '1\n1\n0\n0\n1',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const items = input.trim().split('\n');
  const origin = items[1].split(' ');
  const compare = items[3].split(' ');
  const data = {};
  const result = [];

  origin.forEach(attr => {
    data[attr] = 1;
  });
  compare.forEach(attr => {
    if (data[attr]) {
      result.push(data[attr]);
    } else {
      result.push(0);
    }
  });
  return result.join('\n');
}

export default { solution, testcases };
