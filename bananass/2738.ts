import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '3 3\n1 1 1\n2 2 2\n0 1 0\n3 3 3\n4 4 4\n5 5 100',
    output: '4 4 4\n6 6 6\n5 6 100',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const [xy, ...matrixList] = input.trim().split('\n');
  const [x, y] = xy.split(' ').map(Number);
  const matrix1 = [];
  const matrix2 = [];
  const result = [];
  const resultConvert = [];
  // console.log(`(${x},${y})`);
  matrixList.forEach((attr, index) => {
    if (index < x) {
      matrix1.push(attr.split(' ').map(Number));
    } else {
      matrix2.push(attr.split(' ').map(Number));
    }
  });

  for (let i = 0; i < matrix1.length; i++) {
    const temp = [];
    for (let j = 0; j < matrix1[i].length; j++) {
      temp.push(matrix1[i][j] + matrix2[i][j]);
    }
    result.push(temp);
  }
  result.forEach(attr => resultConvert.push(attr.join(' ')));

  return resultConvert.join('\n');
}

export default { solution, testcases };
