import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '4\n1 3 5 7',
    output: 3,
  },
  {
    input: '14\n1 2 3 5 7 8 9 11 13 17 18 19 20 25 49 121',
    output: 8,
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const [firstLine, itemList] = input.trim().split('\n');
  const items = itemList.split(' ').map(Number);
  let result = 0;

  items.forEach(attr => {
    let noSosu = 0;
    if (attr !== 1) {
      for (let i = 2; i < attr; i++) {
        if (attr % i === 0) {
          noSosu++;
        }
      }
    } else if (attr === 1) {
      noSosu++;
    }

    if (noSosu === 0) {
      result++;
    }
  });

  return result;
}

export default { solution, testcases };
