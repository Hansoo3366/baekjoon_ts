import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '2\n6 12 10\n30 50 72',
    output: '402\n1203',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const [count, ...hotels] = input.trim().split('\n');
  const result = [];

  hotels.forEach(attr => result.push(checkRoom(attr)));

  return result.join('\n');
}

// 101 201 301 401 102 202 302
function checkRoom(hotels) {
  const [H, W, N] = hotels.split(' ');
  const room = [];
  for (let j = 1; j <= W; j++) {
    for (let i = 1; i <= H; i++) {
      // console.log(i, j);
      room.push(i * 100 + j);
    }
  }
  return room[N - 1];
}

export default { solution, testcases };
