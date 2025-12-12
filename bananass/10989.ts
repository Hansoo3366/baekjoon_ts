import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '10\n5\n2\n3\n1\n4\n2\n3\n5\n1\n7',
    output: '1\n1\n2\n2\n3\n3\n4\n5\n5\n7',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  // const [count, ...items] = input.trim().split('\n').map(Number); // 이것만 해도 메모리 초과
  // 1 이 몇개있고, 2가 몇개있고 이런 식으로 저장한다음에 그 숫자 곱해서 하는게 낫겠군
  let text = input;
  const count = Number(text.slice(0, text.indexOf('\n')));
  text = textSlice(text);
  // console.log('text\n', text);
  const result = [];
  for (let i = 0; i < count; i++) {
    console.log('text', text.slice(0, text.indexOf('\n')));
    if (result[Number(text.slice(0, text.indexOf('\n')))]) {
      // console.log('text입니둥', text);
      result[Number(text.slice(0, text.indexOf('\n')))] += 1;
      text = textSlice(text);
    } else {
      result[Number(text.slice(0, text.indexOf('\n')))] = 1;
      text = textSlice(text);
    }
  }
  // console.log(result);
  // items.sort((a, b) => a - b).join('\n');
  // return items.sort((a, b) => a - b).join('\n');
  return 'test';
}
function textSlice(txt) {
  return txt.slice(txt.indexOf('\n'));
}
export default { solution, testcases };
