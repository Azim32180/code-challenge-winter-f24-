// NOTE: These are only SOME of many ways to solve this problem!

// hom
const solution = (inputStr) => {
  if (inputStr.length === 1) return -1;
  const vowels = new Set(['a','e','i','o','u','y']);
  return [...inputStr].findIndex((v,i,a) => {
    if (i === 0) return false;
    if (vowels.has(a[i-1]) === vowels.has(v)) return true;
  });
}

// pure loops
const solution = (inputStr) => {
  if (inputStr.length <= 1) return -1;

  const vowels = new Set(['a','e','i','o','u','y']);
  let prevP = vowels.has(inputStr[0]);

  for (let i = 1; i < inputStr.length; ++i) {
    const currP = vowels.has(inputStr[i]);
    if (currP === prevP) return i;
    prevP = currP;
  }
  return -1;
}
