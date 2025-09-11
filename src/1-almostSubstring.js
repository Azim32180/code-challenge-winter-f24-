const solution = (t, s) => {
  let count = 0;

  for (let i = 0; i <= t.length - 5; i++) {
    let newS = "";

    let first = t[i];
    let second = t[i + 2];
    let third = t[i + 4];

    if (first === s[0] && second === s[1] && third === s[2]) {
      newS += first;
      newS += second;
      newS += third;
    }

    if (newS === s) {
      count++;
    }
  }

  return count;
};

module.exports = {
  solution,
};
