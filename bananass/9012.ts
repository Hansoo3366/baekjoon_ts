import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input:
      '6\n(())())\n(((()())()\n(()())((()))\n((()()(()))(((())))()\n()()()()(()()())()\n(()((())()(',
    output: 'NO\nNO\nYES\nNO\nYES\nNO',
  },
  {
    input: '4\n))()\n(()((()))((\n)))((()(()((((\n)((()()',
    output: 'NO\nNO\nNO\nNO',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const [count, ...items] = input.trim().split('\n');
  const itemList = [];
  const result = [];
  items.forEach(attr => {
    itemList.push(attr.split(''));
  });

  for (let i = 0; i < itemList.length; i++) {
    const temp = [];
    for (let j = 0; j < itemList[i].length; j++) {
      if (itemList[i][j] === '(') {
        temp.push(itemList[i][j]);
      } else if (temp.length > 0 && temp[temp.length - 1] === '(') {
        temp.pop();
      } else {
        temp.push(itemList[i][j]);
      }
    }
    if (temp.length > 0) {
      result.push('NO');
    } else {
      result.push('YES');
    }
  }
  return result.join('\n');
}

export default { solution, testcases };
