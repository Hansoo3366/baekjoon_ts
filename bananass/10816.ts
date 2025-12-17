import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '10\n6 3 2 10 10 10 -10 -10 7 3\n8\n10 9 -5 2 3 4 5 -10',
    output: '3 0 0 1 2 0 0 2',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const [count1, items1, count2, items2] = input.trim().split('\n');
  const origin = {};
  const result = [];
  items1.split(' ').forEach(attr => {
    if (!origin[attr]) {
      origin[attr] = 1;
    } else {
      origin[attr]++;
    }
  });

  items2.split(' ').forEach(attr => {
    if (!origin[attr]) {
      result.push(0);
    } else {
      result.push(origin[attr]);
    }
  });

  return result.join(' ');
}

export default { solution, testcases };
