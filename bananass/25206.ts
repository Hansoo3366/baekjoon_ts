import type { Testcases, Input, Output } from 'bananass';

const testcases = [
  {
    input:
      'ObjectOrientedProgramming1 3.0 A+\nIntroductiontoComputerEngineering 3.0 A+\nObjectOrientedProgramming2 3.0 A0\nCreativeComputerEngineeringDesign 3.0 A+\nAssemblyLanguage 3.0 A+\nInternetProgramming 3.0 B0\nApplicationProgramminginJava 3.0 A0\nSystemProgramming 3.0 B0\nOperatingSystem 3.0 B0\nWirelessCommunicationsandNetworking 3.0 C+\nLogicCircuits 3.0 B0\nDataStructure 4.0 A+\nMicroprocessorApplication 3.0 B+\nEmbeddedSoftware 3.0 C0\nComputerSecurity 3.0 D+\nDatabase 3.0 C+\nAlgorithm 3.0 B0\nCapstoneDesigninCSE 3.0 B+\nCompilerDesign 3.0 D0\nProblemSolving 4.0 P',
    output: 3.284483,
  },
] satisfies Testcases;

function solution(input: Input): Output {
  const grade = {
    'A+': 4.5,
    A0: 4.0,
    'B+': 3.5,
    B0: 3.0,
    'C+': 2.5,
    C0: 2.0,
    'D+': 1.5,
    D0: 1.0,
    F: 0.0,
  };
  const gradeList = input.trim().split('\n');
  let totalGrade = 0;
  let totalCredit = 0;
  gradeList.forEach(attr => {
    const gradeItems = attr.split(' ');
    const credit = Number(gradeItems[1]);
    if (gradeItems[2] !== 'P') {
      const gradeConvert = grade[gradeItems[2]];

      totalGrade += credit * gradeConvert;
      totalCredit += credit;
    }
  });
  return (totalGrade / totalCredit).toFixed(6);
}

export default { solution, testcases };
