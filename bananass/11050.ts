import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '5 2',
    output: '10',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const [N, K] = input.trim().split(' ').map(Number);
  // N명의 인원중에서 K명을 뽑는 경우의 수
  // 예) 5명 중에 2명을 뽑음 / [1,2], [1,3], [1,4]
  // 이항계수공식 = N! / K!(N-K)!
  // 하지만 위 공식은 너무 오래걸리고 메모리를 많이 먹으니 아래 공식 사용하는게 좋음
  // 분자: 5부터 시작해서 숫자 2개를 곱함(5 x 4)
  // 분모: 2부터 1까지 곱함(2 x 1)
  // 계산: (5 x 4) / (2 x 1) = 10
  // 그리고 for 문으로 작성하는게 조음음
  //   const facN = factorial(N);
  //   const facK = factorial(K);
  //   const facNK = factorial(N - K);

  //   return facN / (facK * facNK);
  // }
  // function factorial(num) {
  //   if (num === 0) {
  //     return 1;
  //   }
  //   return num * factorial(num - 1);
  // }
  let facN = 1;
  let facK = 1;
  for (let i = 0; i < K; i++) {
    facN = facN * (N - i);
    facK = facK * (K - i);
  }
  return facN / facK;
}

export default { solution, testcases };
