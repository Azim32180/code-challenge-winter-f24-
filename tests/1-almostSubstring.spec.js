const {
  solution
} = require('../src/1-almostSubstring.js');

const testSuiteName = '1-almostSubstring'

describe(testSuiteName, () => {
  it('Test 1', () => {
    expect((solution('azcabcab','acb'))).toEqual(2);
  });
  it('Test 2', () => {
    expect((solution('','xyz'))).toEqual(0);
  });
  it('Test 3', () => {
    expect((solution('aabbcc','abc'))).toEqual(2);
  });
  it('Test 4', () => {
    expect((solution('aaaaaaaa','aaa'))).toEqual(4);
  });
  it('Test 5', () => {
    expect((solution('aabbccaabbcc','abc'))).toEqual(4);
  });
  it('Test 6', () => {
    expect((solution('aaaabbaaaabb','aab'))).toEqual(4);
  });
  it('Test 7', () => {
    expect((solution('ab','abc'))).toEqual(0);
  });
  it('Test 8', () => {
    expect((solution('rtui','rui'))).toEqual(0);
  });
  it('Test 9', () => {
    expect((solution('qqnnqqnnqn','nqn'))).toEqual(2);
  });
  it('Test 10', () => {
    expect((solution('oooooooopoooooppoooo','oop'))).toEqual(3);
  });
})
