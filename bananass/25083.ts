import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '',
    output: '',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const a = `         ,r'"7\nr\`-_   ,'  ,/\n \\. ". L_r'\n   \`~\\/\n      |\n      |`;
  return a;
}

export default { solution, testcases };
