import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: 'Mississipi',
    output: '?',
  },
  {
    input: 'zZa',
    output: 'Z',
  },
  {
    input: 'z',
    output: 'Z',
  },
  {
    input: 'baaa',
    output: 'A',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const text = input.trim().split('');
  const textList = {};
  let count = 0;
  let result: string;
  text.forEach(attr => {
    textList[attr.toUpperCase()] = 0;
  });

  text.forEach(attr => {
    textList[attr.toUpperCase()] += 1;
  });
  Object.entries(textList).forEach(([key, value]) => {
    if (count < Number(value)) {
      count = Number(value);
      result = key;
    } else if (count === Number(value)) {
      result = '?';
    }
  });

  return result;
}

export default { solution, testcases };
