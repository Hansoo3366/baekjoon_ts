import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: 'ABCDE\nabcde\n01234\nFGHIJ\nfghij',
    output: 'Aa0FfBb1GgCc2HhDd3IiEe4Jj',
  },
  {
    input: 'AABCDD\nafzz\n09121\na8EWg6\nP5h3kx',
    output: 'Aa0aPAf985Bz1EhCz2W3D1gkD6x',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const currentMatrix = input
    .trim()
    .split('\n')
    .map(array => array.split(''));

  const maxCount = 15;

  let result = '';
  // console.log(currentMatrix);
  for (let j = 0; j < maxCount; j++) {
    for (let i = 0; i < currentMatrix.length; i++) {
      if (currentMatrix[i][j] !== undefined) result += currentMatrix[i][j];
    }
  }

  return result;
}

export default { solution, testcases };
