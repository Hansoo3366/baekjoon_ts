import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '6',
    output: 4,
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const count = Number(input.trim());
  const items = [];
  let firstIdx = 1;
  for (let i = 1; i <= count; i++) {
    items.push(i);
  }

  const itemLength = items.length > 1 ? items.length - 2 : 1;
  if (itemLength !== 1) {
    for (let i = 0; i < itemLength; i++) {
      items.push(items[firstIdx]);
      firstIdx += 2;
    }
  } else {
    items.push(1);
  }
  return items.pop();
}

export default { solution, testcases };
