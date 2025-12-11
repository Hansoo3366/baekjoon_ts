import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '6 8 10\n25 52 60\n13 5 12\n0 0 0',
    output: 'right\nwrong\nright',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const itemList = input
    .trim()
    .split('\n')
    .map(array => array.split(' ').map(Number));
  const result = [];
  itemList.forEach(attr => {
    if (attr[0] !== 0 && attr[1] !== 0 && attr[2] !== 0) {
      // C가 반드시 빗변이라는 보장이 없음
      // 그래서 정렬 한번 때리고 계산
      const sortList = attr.sort((a, b) => a - b);
      if (sortList[0] ** 2 + sortList[1] ** 2 === sortList[2] ** 2) {
        result.push('right');
      } else {
        result.push('wrong');
      }
    }
  });
  return result.join('\n');
}

export default { solution, testcases };
