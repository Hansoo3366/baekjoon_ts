import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input: '3\nhappy\nnew\nyear',
    output: 3,
  },
  {
    input: '4\naba\nabab\nabcabc\na',
    output: 1,
  },
  {
    input: '5\nab\naa\naca\nba\nbb',
    output: 4,
  },
  {
    input: '2\nyzyzy\nzyzyz',
    output: 0,
  },
  {
    input: '1\nz',
    output: 1,
  },
  {
    input: '9\naaa\naaazbz\nbabb\naazz\nazbz\naabbaa\nabacc\naba\nzzaz',
    output: 2,
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const [count, ...text] = input.trim().split('\n');
  let resultCount = 0;
  // console.log(count, text);
  text.forEach(attr => {
    if (textAudit(attr)) {
      resultCount++;
    }
  });
  return resultCount;
}

function textAudit(text: string): boolean {
  // console.log('text audit', text);
  const uncheckedAlpha = text.split('');
  // console.log('text split', uncheckedAlpha);
  const checkedAlpha = [];
  let recentAlpha = '';
  let result = true;
  uncheckedAlpha.forEach(attr => {
    if (recentAlpha === attr || recentAlpha === '') {
      checkedAlpha.push(attr);
    } else if (!checkedAlpha.includes(attr)) {
      checkedAlpha.push(attr);
    } else {
      result = false;
    }
    recentAlpha = attr;
    // console.log('recent', recentAlpha);
    // console.log('checked', checkedAlpha);
  });
  return result;
}

export default { solution, testcases };
