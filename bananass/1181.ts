import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '13\nbut\ni\nwont\nhesitate\nno\nmore\nno\nmore\nit\ncannot\nwait\nim\nyours',
    output: 'i\nim\nit\nno\nbut\nmore\nwait\nwont\nyours\ncannot\nhesitate',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const [firstLine, ...items] = input.trim().split('\n');
  // 중복제거
  const filterdItems = items.filter((item, index) => items.indexOf(item) === index);

  // 순서 정리
  filterdItems.sort((a: string, b: string) => {
    // 길이 낮은 순
    if (a.length !== b.length) {
      return a.length - b.length;
    }

    // 그담 알파벳순
    if (a < b) {
      return -1;
    }
    if (a > b) {
      return 1;
    }
    return 0;
  });

  return filterdItems.join('\n');
}

export default { solution, testcases };
