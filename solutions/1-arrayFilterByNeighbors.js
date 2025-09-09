// NOTE: These are only SOME of many ways to solve this problem!

// reduce
const solution = (numbers) => {
  return numbers.reduce((res, v, i, a) => {
    if (v > (a[i-1] || -Infinity) && v > (a[i-2] || -Infinity)) {
      res.push(v);
    }
    return res;
  }, []);
}

// filter
const solution = (numbers) => {
  return numbers.filter((v,i,a) => {
    const pprev = a[i-2] || Number.NEGATIVE_INFINITY;
    const prev = a[i-1] || Number.NEGATIVE_INFINITY;
    return v > pprev && v > prev ? true : false;
  });
}
