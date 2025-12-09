import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '1 2 3 4 5 6 7 8',
    output: 'ascending',
  },
  {
    input: '8 7 6 5 4 3 2 1',
    output: 'descending',
  },
  {
    input: '8 1 7 2 6 3 5 4',
    output: 'mixed',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const nums = input.trim().split(' ').map(Number);
  let result = '';
  if (nums[0] === 1) {
    for (let i = 0; i < nums.length; i++) {
      if (i + 1 === nums[i]) {
        result = 'ascending';
      } else {
        result = 'mixed';
        break;
      }
    }
  } else if (nums[0] === 8) {
    for (let i = 8; i > 0; i--) {
      if (i === nums[8 - i]) {
        result = 'descending';
      } else {
        result = 'mixed';
        break;
      }
    }
  } else {
    result = 'mixed';
  }

  return result;
}

export default { solution, testcases };
