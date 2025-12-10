import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '3\n4\n5',
    output: '2\n29',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const numItems = input.trim().split('\n');
  let numResult = 0;
  let textNumResult = 0;
  let textResult = '';
  numItems.forEach((attr, index) => {
    if (index === 2) {
      numResult -= Number(attr);
      textNumResult = Number(textResult) - Number(attr);
    } else {
      numResult += Number(attr);
      textResult += attr;
    }
  });
  return `${numResult}\n${textNumResult}`;
}

export default { solution, testcases };
