const {
  solution
} = require('../src/2-busWaitingTime.js');

const testSuiteName = '2-busWaitingTime'

describe(testSuiteName, () => {
  it('Test 1', () => {
    expect((solution(
      ...Object.values({
        schedule:
        ["12:30",
         "14:00",
         "19:55"],
        time: "14:30"
        })
    ))).toEqual(30);
  });
  it('Test 2', () => {
    expect((solution(
      ...Object.values({
        schedule:
        ["00:00",
         "14:00",
         "19:55"],
        time: "00:00"
        })
    ))).toEqual(-1);
  });
  it('Test 3', () => {
    expect((solution(
      ...Object.values({
        schedule:
        ["12:30",
         "14:00",
         "19:55"],
        time: "14:00"
        })
    ))).toEqual(90);
  });
  it('Test 4', () => {
    expect((solution(
      ...Object.values({
        schedule:
        ["12:30",
         "14:00",
         "19:55"],
        time: "22:46"
        })
    ))).toEqual(171);
  });
  it('Test 5', () => {
    expect((solution(
      ...Object.values({
        schedule:
        ["01:09",
         "03:58",
         "22:33"],
        time: "05:13"
        })
    ))).toEqual(75);
  });
  it('Test 6', () => {
    expect((solution(
      ...Object.values({
        schedule:
        ["06:36",
         "08:17",
         "20:54"],
        time: "05:09"
        })
    ))).toEqual(-1);
  });
  it('Test 7', () => {
    expect((solution(
      ...Object.values({
        schedule:
        ["11:10",
         "13:36",
         "14:55",
         "21:48",
         "22:41"],
        time: "19:05"
        })
    ))).toEqual(250);
  });
  it('Test 8', () => {
    expect((solution(
      ...Object.values({
        schedule:
        ["00:33",
         "02:28",
         "10:12",
         "12:24",
         "15:43",
         "21:50",
         "22:16"],
        time: "09:18"
        })
    ))).toEqual(410);
  });
  it('Test 9', () => {
    expect((solution(
      ...Object.values({
        schedule:
        ["00:41",
         "03:18",
         "03:57",
         "04:15",
         "04:41",
         "05:43",
         "12:10",
         "21:32",
         "21:41",
         "21:50"],
        time: "13:18"
        })
    ))).toEqual(68);
  });
  it('Test 10', () => {
    expect((solution(
      ...Object.values({
        schedule:
        ["01:36",
         "02:44",
         "08:28",
         "12:28",
         "12:42",
         "12:46",
         "15:15",
         "15:29",
         "21:48",
         "22:46"],
        time: "10:36"
        })
    ))).toEqual(128);
  });
})
