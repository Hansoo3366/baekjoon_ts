import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input:
      '15\npush 1\npush 2\nfront\nback\nsize\nempty\npop\npop\npop\nsize\nempty\npop\npush 3\nempty\nfront',
    output: '1\n2\n2\n0\n1\n2\n-1\n0\n1\n-1\n0\n3',
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const [count, ...items] = input.trim().split('\n');
  const temp = [];
  const result = [];

  items.forEach(attr => {
    if (attr === 'pop') {
      result.push(arrPop(temp));
    } else if (attr === 'size') {
      result.push(temp.length);
    } else if (attr === 'empty') {
      result.push(arrEmpty(temp));
    } else if (attr === 'front') {
      result.push(arrFront(temp));
    } else if (attr === 'back') {
      result.push(arrBack(temp));
    } else {
      const pushTemp = attr.split(' ');
      temp.push(Number(pushTemp[1]));
    }
  });
  // console.log(result);
  // const test = [0, 2, 1];
  // console.log(test.pop());
  return result.join('\n');
}

// function arrTop(arr) {
//   if (arr.length > 0) {
//     return arr[arr.length - 1];
//   }
//   return -1;
// }
// function arrSize(arr) {
//   return arr.length;
// }

function arrEmpty(arr) {
  if (arr.length === 0) {
    return 1;
  } else {
    return 0;
  }
}

function arrPop(arr) {
  if (arr.length > 0) {
    return arr.shift();
  } else {
    return -1;
  }
}

function arrFront(arr) {
  if (arr.length > 0) {
    return arr[0];
  } else {
    return -1;
  }
}
function arrBack(arr) {
  if (arr.length > 0) {
    return arr[arr.length - 1];
  } else {
    return -1;
  }
}
export default { solution, testcases };
