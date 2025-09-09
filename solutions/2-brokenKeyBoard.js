// NOTE: These are only SOME of many ways to solve this problem!

// hom
const solution = (text, sticky) => {
  return [...text]
    .map((v, i, a) => {
      // replacing stickies with a special char,
      // in this case a '', in order to remove/filter later
      if (sticky.includes(v.toLowerCase()) && v === a[i+1]) {
        a[i+1] = '';
      }
      return v;
    })
    .filter((v) => v !== '')
    .join('');
}

// pure loops
const solution = (text, sticky) => {
  const res = [];
  for (let i = 0; i < text.length; ++i) {
    // always push, but if sticky, skip one more
    const char = text[i];
    if (sticky.includes(char.toLowerCase())) ++i;
    res.push(char);
  }
  return res.join('');
}
