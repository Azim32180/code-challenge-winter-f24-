const {
  solution
} = require('../src/2-largestPullRequest.js');

const testSuiteName = '2-largestPullRequest'

describe(testSuiteName, () => {
  it('Test 1', () => {
    expect((solution(
      ["switch branch1", 
       "push file1", 
       "push file2", 
       "push file1", 
       "switch branch2", 
       "switch issue2", 
       "push file1", 
       "push file2", 
       "push file3"]
    ))).toEqual('issue2');
  });
  it('Test 2', () => {
    expect((solution(
      ["switch dockerUpdate", 
       "push mainFile", 
       "switch myissue2", 
       "push configFile", 
       "push configFile", 
       "switch dockerUpdate", 
       "push configFile"]
    ))).toEqual("dockerUpdate");
  });
  it('Test 3', () => {
    expect((solution(
      ["switch hotfix2", 
       "push configFile", 
       "switch hotfix2", 
       "push configFile", 
       "switch hotfix42", 
       "push configFile", 
       "switch hotfix42", 
       "push configFile2"]
    ))).toEqual("hotfix42");
  });
  it('Test 4', () => {
    expect((solution(
      ["switch hotfix3", 
       "push configFile", 
       "push mainFile", 
       "switch otherIssue", 
       "push file1", 
       "push file2", 
       "push file5"]
    ))).toEqual("otherIssue");
  });
  it('Test 5', () => {
    expect((solution(
      ["switch bug1", 
       "push configFile", 
       "push configFile", 
       "switch problem2", 
       "push readme", 
       "push abc", 
       "push mainFile", 
       "push abc"]
    ))).toEqual("problem2");
  });
  it('Test 6', () => {
    expect((solution(
      ["switch pull1", 
       "push a", 
       "push b", 
       "switch pull1", 
       "push c", 
       "switch pull2", 
       "push a", 
       "push b"]
    ))).toEqual("pull1");
  });
  it('Test 7', () => {
    expect((solution(
      ["switch minorChange", 
       "push abc"]
    ))).toEqual("minorChange");
  });
  it('Test 8', () => {
    expect((solution(
      ["switch issue869", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "switch dockerUpdate", 
       "push mainFile", 
       "push configFile"]
    ))).toEqual("dockerUpdate");
  });
  it('Test 9', () => {
    expect((solution(
      ["switch configurationChange", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "push configFile", 
       "switch dockerUpdate", 
       "push mainFile", 
       "push configFile", 
       "switch issue66", 
       "push issue66", 
       "push packageFile", 
       "push configFileev", 
       "switch configFileA", 
       "push fileA", 
       "push fileB", 
       "push fileB"]
    ))).toEqual("issue66");
  });
})
