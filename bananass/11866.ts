import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '7 3',
    output: '<3, 6, 2, 7, 5, 1, 4>',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const [count, diff] = input.trim().split(' ').map(Number);
  const items = [];
  const result = [];
  for (let i = 1; i <= count; i++) {
    items.push(i);
  }
  let itemCount = 1;
  while (items.length > 0) {
    if (itemCount === diff) {
      result.push(items.shift());
      itemCount = 1;
    } else {
      const temp = items.shift();
      items.push(temp);
      itemCount++;
    }
  }
  // console.log(count, diff);
  // console.log(items);
  // console.log(result);
  return `<${result.join(', ')}>`;
}

export default { solution, testcases };
