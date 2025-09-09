// NOTE: These are only SOME of many ways to solve this problem!

// helper, hom
const solution = (schedule, time) => {
  const convert = (time) =>
    time
      .split(':')
      .map(v => Number(v))
      .reduce((res,v,i) => (i === 0) ? res+(v*60) : res+v, 0);

  const schedInMin = schedule.map(convert);
  const timeInMin = convert(time);
  const index = schedInMin.findIndex(v => v >= timeInMin);

  if (index === 0) return -1;
  if (index === -1) return timeInMin-schedInMin[schedInMin.length-1];
  return timeInMin-schedInMin[index-1];
}

// helper, pure loop
const solution = (schedule, time) => {
  let res = -1;

  const convertToMin = (string) => {
    const [hour, mins] = string.split(':').map(v => Number(v));
    return hour*60 + mins;
  }

  const currT = convertToMin(time);
  for (const t of schedule.map(convertToMin)) {
    console.log(currT, t);
    if (currT > t) res = currT-t;
  }

  return res;
}
