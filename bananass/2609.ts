import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '24 18',
    output: '6\n72',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const nums = input.trim().split(' ').map(Number);

  return `${Euclidean(nums[0], nums[1])}\n${(nums[0] * nums[1]) / Euclidean(nums[0], nums[1])}`;
}
function Euclidean(a, b) {
  // loop1 : a = 2484, b = 4212
  // loop2 : a = 4212, b = 2484
  // loop3 : a = 2484, b = 1728
  // loop4 : a = 1728, b = 756
  // loop5 : a = 756, b = 216
  // loop6 : a = 216, b = 108 -> a % b === 0 이므로 b 전달

  const r = a % b;
  if (r === 0) {
    return b;
  }
  return Euclidean(b, r);
}

export default { solution, testcases };
