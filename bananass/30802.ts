import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '23\n3 1 4 1 5 9\n5 7',
    output: '7\n3 2',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const [firstLine, ...itemList] = input.trim().split('\n');
  const items = itemList.map(array => array.split(' ').map(Number));
  const N = Number(firstLine); // 총 참가 인원
  const T = items[1][0]; // 티셔츠 한 묶음 갯수
  const P = items[1][1]; // 펜 한 묶음 갯수
  let resultT = 0;
  const resultP = [];
  for (let i = 0; i < items[0].length; i++) {
    resultT += Math.ceil(items[0][i] / T);
  }
  resultP.push(Math.floor(N / P));
  resultP.push(N % P);
  return `${resultT}\n${resultP.join(' ')}`;
}

export default { solution, testcases };
