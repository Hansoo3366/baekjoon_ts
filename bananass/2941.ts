import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: 'ljes=njak',
    output: 6,
  },
  {
    input: 'ddz=z=',
    output: 3,
  },
  {
    input: 'nljj',
    output: 3,
  },
  {
    input: 'c=c=',
    output: 2,
  },
  {
    input: 'dz=ak',
    output: 3,
  },
] satisfies Testcases;

function solution(input: Input): Output {
  let text = input.trim();
  const alphaList = ['c=', 'c-', 'dz=', 'd-', 'lj', 'nj', 's=', 'z='];
  let count = 0;
  alphaList.forEach(attr => {
    while (text.indexOf(attr) !== -1) {
      count += 1;
      text = text.replace(attr, ' ');
    }
  });
  text = text.replace(/\s/g, '');
  count += text.length;

  return count;
}

export default { solution, testcases };
