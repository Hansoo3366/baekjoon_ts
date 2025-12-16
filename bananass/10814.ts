import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '3\n21 Junkyu\n21 Dohyun\n20 Sunyoung',
    output: '20 Sunyoung\n21 Junkyu\n21 Dohyun',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const [count, ...items] = input.trim().split('\n');
  const account = [];
  const result = [];
  items.forEach((attr, index) => {
    const temp = attr.split(' ');
    const user = { name: temp[1], age: Number(temp[0]), registIdx: index };
    account.push(user);
  });
  account.sort((a, b) => {
    if (a.age !== b.age) {
      return a.age - b.age;
    } else {
      return a.registIdx - b.registIdx;
    }
  });

  account.forEach(attr => {
    result.push(`${attr.age} ${attr.name}`);
  });
  return result.join('\n');
}

export default { solution, testcases };
