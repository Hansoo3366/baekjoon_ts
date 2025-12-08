import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: 'WA',
    output: 13,
  },
  {
    input: 'UNUCIC',
    output: 36,
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const text = input.trim().split('');
  let count = 0;
  const dial = {
    2: ['A', 'B', 'C'],
    3: ['D', 'E', 'F'],
    4: ['G', 'H', 'I'],
    5: ['J', 'K', 'L'],
    6: ['M', 'N', 'O'],
    7: ['P', 'Q', 'R', 'S'],
    8: ['T', 'U', 'V'],
    9: ['W', 'X', 'Y', 'Z'],
  };
  text.forEach(attr => {
    Object.entries(dial).forEach(([key, value]) => {
      count += value.includes(attr) ? Number(key) + 1 : 0;
    });
  });

  return count;
}

export default { solution, testcases };
