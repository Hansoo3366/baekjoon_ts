import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input:
      '8 8\nWBWBWBWB\nBWBWBWBW\nWBWBWBWB\nBWBBBWBW\nWBWBWBWB\nBWBWBWBW\nWBWBWBWB\nBWBWBWBW',
    output: '1',
  },
  {
    input:
      '10 13\nBBBBBBBBWBWBW\nBBBBBBBBBWBWB\nBBBBBBBBWBWBW\nBBBBBBBBBWBWB\nBBBBBBBBWBWBW\nBBBBBBBBBWBWB\nBBBBBBBBWBWBW\nBBBBBBBBBWBWB\nWWWWWWWWWWBWB\nWWWWWWWWWWBWB',
    output: '12',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const [count, ...items] = input.trim().split('\n');
  const [X, Y] = count.split(' ').map(Number);
  const chess = [];
  const result = [];
  let wrongCount = 0;
  let correct = 'W';
  let isCycle = false;

  items.forEach(attr => {
    chess.push(attr.split(''));
  });
  let [xStart, yStart, xEnd, yEnd] = [0, 0, 8, 8];
  while (true) {
    // console.log(xStart, yStart, xEnd, yEnd);

    for (let i = xStart; i < xEnd; i++) {
      for (let j = yStart; j < yEnd; j++) {
        // console.log('\n', 'x: ', i, 'y: ', j);
        // console.log('체스판: ', chess[i][j], '예상: ', correct);
        if (correct !== chess[i][j]) {
          wrongCount++;
          // console.log('틀린 갯수: ', wrongCount);
        }
        if (j !== yEnd - 1) {
          correct = correct === 'W' ? 'B' : 'W';
        }
      }
    }
    if (xEnd === X && yEnd === Y && isCycle === true) {
      result.push(wrongCount);
      break;
    } else if (xEnd === X && yEnd === Y && isCycle === false) {
      result.push(wrongCount);
      wrongCount = 0;
      [xStart, yStart, xEnd, yEnd] = [0, 0, 8, 8];
      isCycle = true;
      correct = 'B';
    } else if (yEnd !== Y) {
      result.push(wrongCount);
      wrongCount = 0;
      yStart++;
      yEnd++;
    } else {
      result.push(wrongCount);
      wrongCount = 0;
      xStart++;
      xEnd++;
      yStart = 0;
      yEnd = 8;
      correct = isCycle ? 'B' : 'W';
    }
  }

  // console.log(result);
  return Math.min(...result);
}

export default { solution, testcases };
