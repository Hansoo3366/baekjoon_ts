import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '9788968322*73',
    output: '2',
  },
  // {
  //   input: '9788968320273',
  //   output: '2',
  // },
] satisfies Testcases;

function solution(input: Input): Output {
  const items = input.trim().split('');
  let result = 0;
  let emptyIdx = 0;

  items.forEach((attr, index) => {
    if (attr === '*') {
      emptyIdx = index;
      result += 0;
    } else if (index % 2 === 1) {
      result += 3 * Number(attr);
    } else {
      result += Number(attr);
    }
  });

  if (emptyIdx % 2 === 1) {
    return ((result % 10) * 3) % 10;
  } else {
    return 10 - (result % 10);
  }
}

export default { solution, testcases };
