import * as fs from 'fs';

export function getTestData(testCase: string) {

  const data = JSON.parse(
    fs.readFileSync('testData/data.json', 'utf-8')
  );

  return data[testCase];
}