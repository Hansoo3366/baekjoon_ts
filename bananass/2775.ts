import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '2\n1\n3\n14\n14',
    output: '6\n10',
  },
] satisfies Testcases;

// 값을 저장하고 땡겨와야 계산 시간 단축
// 계산할때마다, 재귀함수 호출 시 타임 에러남 유의
const result: number[][] = Array(15)
  .fill(null)
  .map(() => Array(15).fill(0));
function solution(input: Input): Output {
  const [firstLine, ...items] = input.trim().split('\n').map(Number);
  const k = [];
  const n = [];
  const resultText = [];
  items.forEach((attr, index) => {
    if (index % 2 === 0) {
      k.push(attr);
    } else {
      n.push(attr);
    }
  });
  for (let i = 0; i < firstLine; i++) {
    resultText.push(numSum(k[i], n[i]));
  }
  return resultText.join('\n');
}
function numSum(k, n) {
  if (k === 0) {
    // console.log(k, n);
    result[k][n] = n;
    return n;
  }

  let sum = 0;
  for (let i = 0; i <= n; i++) {
    if (result[k - 1][i]) {
      sum += result[k - 1][i];
    } else {
      sum += numSum(k - 1, i);
    }
  }
  result[k][n] = sum;
  return sum;
}
export default { solution, testcases };
