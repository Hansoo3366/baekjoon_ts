import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  // {
  //   input: '5\nabcde',
  //   output: 4739715,
  // },
  // {
  //   input: '3\nzzz',
  //   output: 25818,
  // },
  // {
  //   input: '1\ni',
  //   output: 9,
  // },
  {
    input: '50\nabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwx',
    output: 0, // overflow 테스트용 - 실제 값은 실행 후 확인 필요
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const r = 31; // 곱하는 수
  const m = 1234567891; // 나누는 수
  const alpha = 'abcdefghijklmnopqrstuvwxyz';
  const [firstLine, itemList] = input.trim().split('\n');
  const items = itemList.split('');
  let result = 0;

  items.forEach((attr, index) => {
    // alpha.indexOf(attr) + 1; 알파벳 번호
    const alphaCount = alpha.indexOf(attr) + 1;
    let temp = 1;
    for (let i = 0; i < index; i++) {
      temp = (temp * r) % m;
      // console.log(temp);
    }
    // console.log(alphaCount * temp);
    result = (result + alphaCount * temp) % m;
  });

  return result;
}

export default { solution, testcases };
