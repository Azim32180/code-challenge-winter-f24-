// NOTE: These are only SOME of many ways to solve this problem!

// some hom, destructuring
const solution = (t, s) => {
  t = [...t];
  return [...t].slice(4).reduce((count, v, i) => {
    if (s === t[i]+t[i+2]+t[i+4]) return count + 1;
    return count;
  }, 0)
}

// pure loops
const solution = (t, s) => {
  if (t.length < 5) return 0;
  let res = 0;
  for (let i = 0; i < t.length-4; ++i) {
    if (`${t[i]}${t[i+2]}${t[i+4]}` === s) res += 1;
  }
  return res;
}
