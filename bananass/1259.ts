import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '121\n1231\n1\n0',
    output: 'yes\nno\nyes',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const nums = input
    .trim()
    .split('\n')
    .map(array => array.split('').map(Number));
  const result = [];
  nums.forEach(attr => {
    const temp = [];
    let checked = '';
    if (attr.length >= 1 && attr[0] !== 0) {
      for (let i = attr.length - 1; i >= 0; i--) {
        temp.push(attr[i]);
      }
      for (let j = 0; j < attr.length; j++) {
        if (attr[j] === temp[j]) {
          checked = 'yes';
        } else {
          checked = 'no';
          break;
        }
      }
      result.push(checked);
    }

    // console.log('\n', attr);
    // console.log(temp);
  });
  // console.log(result);
  return result.join('\n');
}

export default { solution, testcases };
