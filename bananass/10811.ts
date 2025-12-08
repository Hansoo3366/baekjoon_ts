import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '5 4\n1 2\n3 4\n1 4\n2 2',
    output: '3 4 1 2 5',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const allCommand: string[] = input.trim().split('\n');
  const [firstLine, ...process] = allCommand;
  const [N, M] = firstLine.split(' ').map(Number);
  let result = new Array(N);
  // console.log(result, process, M);
  for (let i = 0; i < N; i++) {
    result[i] = i + 1;
  }
  process.forEach(attr => {
    const [a, b] = attr.split(' ').map(Number);
    const front = result.slice(0, a - 1);
    const target = result.slice(a - 1, b).reverse();
    const rear = result.slice(b);
    // const back = result.slice()
    result = [...front, ...target, ...rear];
  });

  return result.join(' ');
}

export default { solution, testcases };
