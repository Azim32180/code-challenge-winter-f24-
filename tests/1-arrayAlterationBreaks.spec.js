const {
  solution
} = require('../src/1-arrayAlterationBreaks.js');

const testSuiteName = '1-arrayAlterationBreaks'

describe(testSuiteName, () => {
  it('Test 1', () => {
    expect((solution([1, 3, 1, 2, 1, 3]))).toEqual(3);
  });
  it('Test 2', () => {
    expect((solution([1, 3, 1, 3, 1, 3]))).toEqual(-1);
  });
  it('Test 3', () => {
    expect((solution([0]))).toEqual(-1);
  });
  it('Test 4', () => {
    expect((solution([-1000000000, 0, 1000000000, 0, -1000000000]))).toEqual(2);
  });
  it('Test 5', () => {
    expect((solution([3, 3, 3, 3, 3, 3, 3, 3, 3, 3]))).toEqual(-1);
  });
  it('Test 6', () => {
    expect((solution([-1, 444, -1, 444, -1, 444, -1, -1, -442024811, 447425003]))).toEqual(7);
  });
  it('Test 7', () => {
    expect((solution([77, 0, 0, 0, 77, 0, 77, 0, 77, 0]))).toEqual(2);
  });
  it('Test 8', () => {
    expect((solution([-1, 1, -1, 1, -1, 1, -1, 1, -1, 872885721]))).toEqual(9);
  });
  it('Test 9', () => {
    expect((solution([230380705, 944396167, -636263320, -942060800, -116260950, -126531946, -838921202, -778277028, -731398807, -314653898]))).toEqual(2);
  });
  it('Test 10', () => {
    expect((solution([-1000000000, 1000000000, -1000000000, 1000000000, -1000000000, 1000000000, -1000000000, 1000000000, -1000000000, 1000000000]))).toEqual(-1);
  });
})
