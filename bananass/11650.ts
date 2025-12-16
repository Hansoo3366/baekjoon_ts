import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '5\n3 4\n1 1\n1 -1\n2 2\n3 3',
    output: '1 -1\n1 1\n2 2\n3 3\n3 4',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const [count, ...items] = input.trim().split('\n');
  const itemList = [];
  const result = [];
  items.forEach(attr => {
    const temp = attr.split(' ').map(Number);
    const temp2 = { x: temp[0], y: temp[1] };
    itemList.push(temp2);
  });
  itemList.sort((a, b) => {
    if (a.x !== b.x) {
      return a.x - b.x;
    } else {
      return a.y - b.y;
    }
  });

  itemList.forEach(attr => {
    result.push(`${attr.x} ${attr.y}`);
  });
  return result.join('\n');
}

export default { solution, testcases };
