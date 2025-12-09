import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input:
      '3 23 85 34 17 74 25 52 65\n10 7 39 42 88 52 14 72 63\n87 42 18 78 53 45 18 84 53\n34 28 64 85 12 16 75 36 55\n21 77 45 35 28 75 90 76 1\n25 87 65 15 28 11 37 28 74\n65 27 75 41 7 89 78 64 39\n47 47 70 45 23 65 3 41 44\n87 13 82 38 31 12 29 29 80',
    output: '90\n5 7',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const matrixList = input.trim().split('\n');
  const matrix = [];
  const xItems = [];
  const xCoord = [];
  const xyCoord = [];
  matrixList.forEach(attr => matrix.push(attr.split(' ').map(Number)));
  // 1단계: 각 행을 순회하며 행별 최댓값과 그 열 인덱스를 저장
  // xItems: 각 행의 최댓값들을 담은 배열
  // xCoord: 각 행의 최댓값이 위치한 열 인덱스를 담은 배열
  matrix.forEach(attr => {
    xItems.push(Math.max(...attr));
    xCoord.push(attr.indexOf(Math.max(...attr)));
  });

  // 2단계: 모든 행의 최댓값들 중에서 전체 최댓값을 찾음
  const maxValue = Math.max(...xItems);

  // 3단계: 전체 최댓값이 위치한 행 번호와 열 번호를 찾아 저장 (1-based index)
  const maxRowIndex = xItems.indexOf(Math.max(...xItems));
  xyCoord.push(maxRowIndex + 1); // 행 번호
  xyCoord.push(xCoord[maxRowIndex] + 1); // 열 번호

  return `${maxValue}\n${xyCoord.join(' ')}`;
}

export default { solution, testcases };
