const {
  solution
} = require('../src/2-brokenKeyBoard.js');

const testSuiteName = '2-brokenKeyBoard'

describe(testSuiteName, () => {
  it('Test 1', () => {
    expect((solution(
      ...Object.values({
        text: "Heellllo, thiisss is CCodeeSiggnall!",
        sticky:
        ["c",
         "e",
         "l",
         "m"]
        })
    ))).toEqual("Hello, thiisss is CodeSiggnal!");
  });
  it('Test 2', () => {
    expect((solution(
      ...Object.values({
        text: "BBannanna",
        sticky: ["n"]
        })
    ))).toEqual("BBanana");
  });
  it('Test 3', () => {
    expect((solution(
      ...Object.values({
        text: "1 hhourr != 600 mmmmiinuttess",
        sticky:
        ["h",
         "r",
         "s"]
        })
    ))).toEqual("1 hour != 600 mmmmiinuttes");
  });
  it('Test 4', () => {
    expect((solution(
      ...Object.values({
        text: "CCOodDeEsSSIIiiGGGNnnNal",
        sticky:
        ["c",
         "i"]
        })
    ))).toEqual("COodDeEsSSIiGGGNnnNal");
  });
  it('Test 5', () => {
    expect((solution(
      ...Object.values({
        text: "Aa, BB, CCCC, DDD, EEeee; FFFFff, ccFFccCC",
        sticky:
        ["f",
         "c"]
        })
    ))).toEqual("Aa, BB, CC, DDD, EEeee; FFf, cFcC");
  });
  it('Test 6', () => {
    expect((solution(
      ...Object.values({
        text: ".",
        sticky:
        ["a",
         "b",
         "c"]
        })
    ))).toEqual(".");
  });
  it('Test 7', () => {
    expect((solution(
      ...Object.values({
        text: "HHhhAAaaMMmm",
        sticky: []
        })
    ))).toEqual("HHhhAAaaMMmm");
  });
  it('Test 8', () => {
    expect((solution(
      ...Object.values({
        text: "LLLLenstra LLLLenstra LLLLovasz",
        sticky: ["l"]
        })
    ))).toEqual("LLenstra LLenstra LLovasz");
  });
  it('Test 9', () => {
    expect((solution(
      ...Object.values({
        text: "mmmmPPPPPKKKGGTTGGTTGGTTGGTTeeeebbBB",
        sticky:
        ["m",
         "g",
         "t"]
        })
    ))).toEqual("mmPPPPPKKKGTGTGTGTeeeebbBB");
  });
  it('Test 10', () => {
    expect((solution(
      ...Object.values({
        text: "ThMpVD00JNQQo850aZZoqqqq",
        sticky:
        ["c",
         "u",
         "q",
         "z"]
        })
    ))).toEqual("ThMpVD00JNQo850aZoqq");
  });
})
